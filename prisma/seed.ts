// Loads the content currently hardcoded in src/data/mockData.ts into the
// database. Non-destructive: every write creates missing rows only (update: {})
// so running this again never overwrites admin edits or decremented stock.
//
// Run with: npx prisma db seed

import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import {
  PRODUCTS,
  EVENTS,
  CODEN_ENUGU_UNIVERSITIES,
  ANIME_TICKET_TIERS,
  CODEN_TICKET_TIERS,
  COMMUNITIES,
  FORUM_POSTS,
} from '../src/data/mockData';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  for (const p of PRODUCTS) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: {},
      create: {
        id: p.id,
        name: p.name,
        category: p.category,
        price: p.price,
        currency: p.currency,
        rating: p.rating,
        images: p.images,
        description: p.description,
        stock: p.stock,
        tags: p.tags ?? [],
        isPublished: p.isPublished ?? true,
      },
    });
  }
  console.log(`Seeded ${PRODUCTS.length} products`);

  for (const e of EVENTS) {
    const scheduleDefaults = e.id === 'shibuya-fest-3'
      ? {
          startsAt: new Date('2026-12-13T11:00:00.000Z'),
          endsAt: new Date('2026-12-13T17:00:00.000Z'),
          timeZone: 'Africa/Lagos',
          isAnnual: true,
          seriesKey: 'shibuya-fest',
        }
      : e.id === 'coden-2027'
        ? {
            timeZone: 'Africa/Lagos',
            isAnnual: true,
            seriesKey: 'coden',
          }
        : {};

    await prisma.event.upsert({
      where: { id: e.id },
      update: e.id === 'shibuya-fest-3'
        ? { date: e.date, price: e.price, ...scheduleDefaults }
        : e.id === 'coden-2027'
          ? scheduleDefaults
          : {},
      create: {
        id: e.id,
        title: e.title,
        date: e.date,
        ...scheduleDefaults,
        location: e.location,
        category: e.category,
        price: e.price,
        image: e.image,
        description: e.description,
        featured: e.featured ?? false,
        hasUniversityHubs: e.hasUniversityHubs ?? false,
      },
    });
  }
  console.log(`Seeded ${EVENTS.length} events`);

  // University hubs only make sense attached to CODEN today. If you add a
  // second hasUniversityHubs event later, give its hubs their own array in
  // mockData.ts and extend this loop rather than reusing this constant.
  const codenEvent = EVENTS.find((e) => e.hasUniversityHubs);
  if (codenEvent) {
    const existingCount = await prisma.eventUniversityHub.count({ where: { eventId: codenEvent.id } });
    if (existingCount === 0) {
      await prisma.eventUniversityHub.createMany({
        data: CODEN_ENUGU_UNIVERSITIES.map((u) => ({
          eventId: codenEvent.id,
          name: u.name,
          location: u.location,
          role: u.role,
        })),
      });
      console.log(`Seeded ${CODEN_ENUGU_UNIVERSITIES.length} university hubs for ${codenEvent.id}`);
    } else {
      console.log(`Skipped seeding university hubs for ${codenEvent.id} (${existingCount} already exist)`);
    }
  }

  // Ticket tiers: ANIME_TICKET_TIERS belong to the Shibuya-style event(s),
  // CODEN_TICKET_TIERS to the one with hasUniversityHubs — matching the
  // if/else already in mockData.ts's getTicketTiersForEvent().
  const codenEventId = EVENTS.find((e) => e.hasUniversityHubs)?.id;
  const animeEvents = EVENTS.filter((e) => e.id !== codenEventId);

  for (const event of animeEvents) {
    await prisma.ticketTier.updateMany({
      where: { eventId: event.id, id: { in: ['hashira-brigade', 'overlord-legion'] } },
      data: { isActive: false },
    });
  }

  for (const tier of CODEN_TICKET_TIERS) {
    if (!codenEventId) break;
    await prisma.ticketTier.upsert({
      where: { id: tier.id },
      update: {},
      create: {
        id: tier.id,
        eventId: codenEventId,
        title: tier.title,
        theme: tier.theme,
        capacity: tier.capacity,
        groupSize: tier.groupSize,
        price: tier.price,
        perks: tier.perks,
      },
    });
  }
  for (const event of animeEvents) {
    for (const tier of ANIME_TICKET_TIERS) {
      // Tier ids are shared across every anime-style event in the mock data,
      // so make them unique per event here to avoid a primary-key clash.
      const id = animeEvents.length > 1 ? `${event.id}__${tier.id}` : tier.id;
      await prisma.ticketTier.upsert({
        where: { id },
        update: {
          title: tier.title,
          theme: tier.theme,
          capacity: tier.capacity,
          groupSize: tier.groupSize,
          price: tier.price,
          perks: tier.perks,
          isActive: true,
        },
        create: {
          id,
          eventId: event.id,
          title: tier.title,
          theme: tier.theme,
          capacity: tier.capacity,
          groupSize: tier.groupSize,
          price: tier.price,
          perks: tier.perks,
        },
      });
    }
  }
  console.log(`Seeded ticket tiers for ${EVENTS.length} events`);

  for (const c of COMMUNITIES) {
    await prisma.community.upsert({
      where: { id: c.id },
      update: {},
      create: {
        id: c.id,
        name: c.name,
        avatar: c.avatar,
        banner: c.banner,
        verified: c.verified,

        tags: c.tags,
        description: c.description,
      },
    });
  }
  console.log(`Seeded ${COMMUNITIES.length} communities`);

  // Create a mock user for legacy seeded posts
  const mockUser = await prisma.user.upsert({
    where: { email: 'mock@animewonderous.com' },
    update: {},
    create: {
      username: 'system',
      name: 'Anime Wonderous System',
      email: 'mock@animewonderous.com',
      image: '/images/avatars/default.webp',
      password: 'no-password', // Not a real login
    },
  });

  const existingTitles = new Set((await prisma.forumPost.findMany({ select: { title: true } })).map((p) => p.title));
  const newPosts = FORUM_POSTS.filter((p) => !existingTitles.has(p.title));
  if (newPosts.length) {
    await prisma.forumPost.createMany({
      data: newPosts.map((p) => ({
        title: p.title,
        body: p.body,
        category: p.category,
        authorId: mockUser.id,
      })),
    });
  }
  console.log(`Seeded ${newPosts.length} new forum posts`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

