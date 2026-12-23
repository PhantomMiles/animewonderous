import { prisma } from './prisma';
import {
  formatEventDateLabel,
  getNextEventEditionTitle,
  getEventLocalYear,
  setEventLocalYear,
} from './eventSchedule';

const eventEditionInclude = {
  ticketTiers: true,
  universityHubs: true,
} as const;

function isUniqueConstraintError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error &&
    (error as { code?: unknown }).code === 'P2002';
}

/**
 * Lazily creates the next edition of an annual event after its latest edition
 * has ended. The deterministic event ID makes repeated/concurrent page visits
 * idempotent, while each edition keeps its own tickets and order history.
 */
export async function ensureNextAnnualEdition(seriesKey: string, now = new Date()) {
  const editions = await prisma.event.findMany({
    where: {
      seriesKey,
      isAnnual: true,
      startsAt: { not: null },
    },
    include: eventEditionInclude,
    orderBy: { startsAt: 'asc' },
  });

  if (editions.length === 0) return null;

  const latest = editions[editions.length - 1];
  if (!latest.startsAt || !latest.endsAt || latest.endsAt.getTime() >= now.getTime()) {
    return latest;
  }

  const timeZone = latest.timeZone || 'Africa/Lagos';
  const latestStartYear = getEventLocalYear(latest.startsAt, timeZone);
  const latestEndYear = getEventLocalYear(latest.endsAt, timeZone);
  const startYearOffset = latestEndYear - latestStartYear;

  let targetStartYear = latestStartYear + 1;
  let nextStartsAt = setEventLocalYear(latest.startsAt, targetStartYear, timeZone);
  let nextEndsAt = setEventLocalYear(
    latest.endsAt,
    targetStartYear + startYearOffset,
    timeZone,
  );

  // If the app was not visited for one or more years, jump to the next
  // occurrence that has not already ended instead of creating stale editions.
  while (nextEndsAt.getTime() < now.getTime()) {
    targetStartYear += 1;
    nextStartsAt = setEventLocalYear(latest.startsAt, targetStartYear, timeZone);
    nextEndsAt = setEventLocalYear(
      latest.endsAt,
      targetStartYear + startYearOffset,
      timeZone,
    );
  }

  const safeSeriesKey = seriesKey.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
  const editionId = `${safeSeriesKey || 'annual-event'}-${targetStartYear}`;

  const alreadyCreated = await prisma.event.findUnique({
    where: { id: editionId },
    include: eventEditionInclude,
  });
  if (alreadyCreated) return alreadyCreated;

  const createEdition = () => prisma.event.create({
    data: {
      id: editionId,
      title: getNextEventEditionTitle(latest.title),
      date: formatEventDateLabel(nextStartsAt, timeZone),
      startsAt: nextStartsAt,
      endsAt: nextEndsAt,
      timeZone,
      isAnnual: true,
      seriesKey,
      location: latest.location,
      category: latest.category,
      price: latest.price,
      image: latest.image,
      description: latest.description,
      featured: latest.featured,
      hasUniversityHubs: latest.hasUniversityHubs,
      ticketTiers: {
        create: latest.ticketTiers.map((tier) => ({
          id: `${editionId}-${tier.id}`,
          title: tier.title,
          theme: tier.theme,
          capacity: tier.capacity,
          groupSize: tier.groupSize,
          price: tier.price,
          perks: tier.perks,
          isActive: tier.isActive,
        })),
      },
      universityHubs: {
        create: latest.universityHubs.map((hub) => ({
          name: hub.name,
          location: hub.location,
          role: hub.role,
        })),
      },
    },
    include: eventEditionInclude,
  });

  try {
    return await createEdition();
  } catch (error) {
    // Multiple visitors can reach the end-time boundary together. If another
    // request created the deterministic ID first, use that edition.
    if (isUniqueConstraintError(error)) {
      const concurrentEdition = await prisma.event.findUnique({
        where: { id: editionId },
        include: eventEditionInclude,
      });
      if (concurrentEdition) return concurrentEdition;
    }
    throw error;
  }
}

/**
 * Public listings show only the current/upcoming edition for each annual
 * series. Past editions remain in the database for ticket and order history.
 */
export async function getCurrentEventsForDisplay() {
  const storedEvents = await prisma.event.findMany({
    orderBy: { createdAt: 'asc' },
  });
  const seriesKeys = [...new Set(
    storedEvents
      .filter((event) => event.isAnnual && event.seriesKey)
      .map((event) => event.seriesKey as string),
  )];

  const latestEditions = await Promise.all(
    seriesKeys.map((seriesKey) => ensureNextAnnualEdition(seriesKey)),
  );
  const latestBySeries = new Map<string, string>();
  for (let index = 0; index < seriesKeys.length; index += 1) {
    const seriesKey = seriesKeys[index];
    const currentEdition = latestEditions[index];

    if (currentEdition) {
      latestBySeries.set(seriesKey, currentEdition.id);
      continue;
    }

    // Keep annual events visible when their date has not yet been confirmed.
    // For example, CODEN is annual but deliberately has no exact startsAt yet.
    const latestUnscheduledEdition = storedEvents
      .filter((event) => event.isAnnual && event.seriesKey === seriesKey)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0];

    if (latestUnscheduledEdition) {
      latestBySeries.set(seriesKey, latestUnscheduledEdition.id);
    }
  }

  const refreshedEvents = await prisma.event.findMany({
    orderBy: { createdAt: 'asc' },
  });

  return refreshedEvents.filter((event) => {
    if (!event.isAnnual || !event.seriesKey) return true;
    return latestBySeries.get(event.seriesKey) === event.id;
  });
}
