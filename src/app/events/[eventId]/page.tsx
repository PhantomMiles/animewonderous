import { notFound, redirect } from 'next/navigation';
import { prisma } from '../../../lib/prisma';
import { ensureNextAnnualEdition } from '../../../lib/annualEvents';
import EventDetailsPage from '../../../views/EventDetailsPage';

export const dynamic = 'force-dynamic';

export default async function Page({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await params;

  const event = await prisma.event.findUnique({
    where: { id: eventId },
    include: {
      ticketTiers: { where: { isActive: true } },
      universityHubs: true,
    },
  });

  if (!event) notFound();

  if (event.isAnnual && event.seriesKey) {
    const currentEdition = await ensureNextAnnualEdition(event.seriesKey);
    if (currentEdition && currentEdition.id !== event.id) {
      redirect(`/events/${currentEdition.id}`);
    }
  }

  return <EventDetailsPage event={event} />;
}
