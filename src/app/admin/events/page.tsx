import { redirect } from 'next/navigation';
import { prisma } from '../../../lib/prisma';
import { requireSuperAdmin } from '../../../lib/superadmin';
import EventScheduleManager from './EventScheduleManager';

export const dynamic = 'force-dynamic';

export default async function AdminEventsPage() {
  try {
    await requireSuperAdmin();
  } catch {
    redirect('/?auth=signin');
  }

  const events = await prisma.event.findMany({
    orderBy: [{ startsAt: 'asc' }, { createdAt: 'desc' }],
  });

  return (
    <EventScheduleManager
      events={events.map((event) => ({
        id: event.id,
        title: event.title,
        date: event.date,
        startsAt: event.startsAt?.toISOString() ?? null,
        endsAt: event.endsAt?.toISOString() ?? null,
        timeZone: event.timeZone,
        isAnnual: event.isAnnual,
        seriesKey: event.seriesKey,
        location: event.location,
      }))}
    />
  );
}
