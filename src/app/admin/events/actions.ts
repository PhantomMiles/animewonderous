'use server';

import { auth } from '../../../auth';
import { prisma } from '../../../lib/prisma';
import { revalidatePath } from 'next/cache';

const EVENT_TIME_ZONE = 'Africa/Lagos';

async function requireSuperAdmin() {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Not authenticated');
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true },
  });
  if (user?.role !== 'SUPERADMIN') throw new Error('Unauthorized');
}

function parseLagosDateTime(date: string, time: string): Date | null {
  if (!date && !time) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
    throw new Error('Enter both a valid date and time.');
  }
  // Nigeria observes UTC+1 year-round. Keep this conversion explicit so
  // datetime-local values are not accidentally interpreted in the server's timezone.
  const parsed = new Date(`${date}T${time}:00+01:00`);
  if (Number.isNaN(parsed.getTime())) throw new Error('The event date or time is invalid.');
  return parsed;
}

function legacyDateLabel(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: EVENT_TIME_ZONE,
  }).format(date);
}

export async function adminUpdateEventSchedule(input: {
  eventId: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  isAnnual: boolean;
}) {
  await requireSuperAdmin();

  const event = await prisma.event.findUnique({ where: { id: input.eventId } });
  if (!event) throw new Error('Event not found.');

  const startsAt = parseLagosDateTime(input.startDate, input.startTime);
  const endsAt = parseLagosDateTime(input.endDate, input.endTime);
  if (startsAt && endsAt && endsAt <= startsAt) {
    throw new Error('The end time must be later than the start time.');
  }

  const seriesKey = event.seriesKey || event.id;

  // Recurrence is a series-level setting. Turning it off must disable it for
  // all past editions too, otherwise an older record could recreate the series.
  if (event.seriesKey) {
    await prisma.event.updateMany({
      where: { seriesKey: event.seriesKey },
      data: input.isAnnual
        ? { isAnnual: true }
        : { isAnnual: false, seriesKey: null },
    });
  }

  await prisma.event.update({
    where: { id: input.eventId },
    data: {
      startsAt,
      endsAt,
      timeZone: EVENT_TIME_ZONE,
      isAnnual: Boolean(input.isAnnual),
      seriesKey: input.isAnnual ? seriesKey : null,
      ...(startsAt ? { date: legacyDateLabel(startsAt) } : {}),
    },
  });

  revalidatePath('/events');
  revalidatePath(`/events/${input.eventId}`);
  revalidatePath('/admin/events');
}
