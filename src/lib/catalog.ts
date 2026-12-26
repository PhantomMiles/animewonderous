// Database-backed shop queries. Draft listings stay in the admin catalog
// until an administrator publishes them.

import { prisma } from './prisma';
import { getCurrentEventsForDisplay } from './annualEvents';

export function getProducts() {
  return prisma.product.findMany({ where: { isPublished: true }, orderBy: { createdAt: 'desc' } });
}

export function getProductById(id: string) {
  return prisma.product.findFirst({ where: { id, isPublished: true } });
}

export function getEvents() {
  return getCurrentEventsForDisplay();
}

export async function getFeaturedEvents() {
  const events = await getCurrentEventsForDisplay();
  return events.filter((event) => event.featured);
}

export async function getEventsByCategory(category: string) {
  const events = await getCurrentEventsForDisplay();
  if (!category || category.toLowerCase() === 'all') return events;
  return events.filter((event) => event.category.toLowerCase() === category.toLowerCase());
}

export async function getEventById(id: string) {
  return prisma.event.findUnique({
    where: { id },
    include: { universityHubs: true, ticketTiers: true },
  });
}

export function getTicketTiersForEvent(eventId: string) {
  return prisma.ticketTier.findMany({ where: { eventId } });
}

export function getTicketTierById(id: string) {
  return prisma.ticketTier.findUnique({ where: { id } });
}

export function getCommunities() {
  return prisma.community.findMany();
}

export function getCommunityById(id: string) {
  return prisma.community.findUnique({ where: { id } });
}

export function getForumPosts() {
  return prisma.forumPost.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      author: { select: { username: true, image: true } },
      _count: { select: { comments: true, likes: true } }
    }
  });
}

// --- Orders & tickets ---
// Tracked by email rather than a user id, same as the Paystack webhook —
// there's no User table yet. Once real auth exists, swap customerEmail for
// a userId lookup here; nothing else about these functions needs to change.

export function getOrdersForEmail(email: string) {
  return prisma.order.findMany({
    where: { customerEmail: email },
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });
}

export function getTicketsForEmail(email: string) {
  return prisma.ticket.findMany({
    where: { orderItem: { order: { customerEmail: email } } },
    include: { orderItem: { include: { event: true, ticketTier: true } } },
    orderBy: { createdAt: 'desc' },
  });
}

