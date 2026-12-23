import { getEvents } from '../../lib/catalog';
import EventsPage from '../../views/EventsPage';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const events = await getEvents();
  return <EventsPage initialEvents={events} />;
}
