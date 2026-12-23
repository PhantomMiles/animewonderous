import { redirect } from 'next/navigation';
import { auth } from '../../../auth';
import { prisma } from '../../../lib/prisma';
import EventScheduleManager from './EventScheduleManager';

export const dynamic = 'force-dynamic';

export default async function AdminEventsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/?auth=signin');

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true },
  });
  if (user?.role !== 'SUPERADMIN') redirect('/');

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
