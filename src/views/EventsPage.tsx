'use client';

import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Calendar as CalendarIcon, MapPin, Search, ChevronLeft, ChevronRight, ArrowRight, Repeat2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

type EventRecord = {
  id: string;
  title: string;
  date: string;
  startsAt?: string | Date | null;
  endsAt?: string | Date | null;
  timeZone?: string | null;
  isAnnual?: boolean;
  location: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

type Props = { initialEvents: EventRecord[] };

function eventDateKey(value: string | Date, timeZone = 'Africa/Lagos') {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(date);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

function formatEventDate(event: EventRecord) {
  if (!event.startsAt) return event.date || 'Date to be confirmed';
  return new Intl.DateTimeFormat('en-NG', {
    timeZone: event.timeZone || 'Africa/Lagos',
    weekday: 'short', day: 'numeric', month: 'long', year: 'numeric',
    hour: 'numeric', minute: '2-digit',
  }).format(new Date(event.startsAt));
}

function EventCountdown({ event }: { event: EventRecord }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!event.startsAt) return;
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, [event.startsAt]);

  if (!event.startsAt) {
    return <span className="rounded-full bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-400">Exact date to be confirmed</span>;
  }

  const start = new Date(event.startsAt).getTime();
  const end = event.endsAt ? new Date(event.endsAt).getTime() : null;
  if (now >= start && (end === null || now <= end)) {
    return <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-400">Live now</span>;
  }
  if (end !== null && now > end) {
    return <span className="rounded-full bg-surface-elevated px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-text-muted">Event concluded</span>;
  }
  const remaining = Math.max(0, start - now);
  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  return <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">Starts in {days}d {hours}h {minutes}m</span>;
}

export default function EventsPage({ initialEvents }: Props) {
  const router = useRouter();

  useEffect(() => {
    const now = Date.now();
    const annualEndTimes = initialEvents
      .filter((event) => event.isAnnual && event.endsAt)
      .map((event) => new Date(event.endsAt as string | Date).getTime())
      .filter((time) => Number.isFinite(time));

    if (annualEndTimes.length === 0) return;

    const alreadyEnded = annualEndTimes.some((time) => time <= now);
    const nextEnd = Math.min(...annualEndTimes.filter((time) => time > now));
    const delay = alreadyEnded ? 1_000 : Number.isFinite(nextEnd) ? nextEnd - now + 1_000 : null;
    if (delay === null) return;

    const timeout = window.setTimeout(() => router.refresh(), Math.max(1_000, delay));
    return () => window.clearTimeout(timeout);
  }, [initialEvents, router]);

  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = useMemo(
    () => Array.from(new Set(initialEvents.map((event) => event.category).filter(Boolean))),
    [initialEvents],
  );

  const days = useMemo(() => {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(firstDay).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)];
  }, [month]);

  const eventDates = useMemo(() => {
    const map = new Map<string, number>();
    for (const event of initialEvents) {
      if (!event.startsAt) continue;
      const key = eventDateKey(event.startsAt, event.timeZone || 'Africa/Lagos');
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return map;
  }, [initialEvents]);

  const filteredEvents = useMemo(() => initialEvents.filter((event) => {
    const matchesSearch = !search.trim() || [event.title, event.description, event.location, event.category]
      .some((value) => value?.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(event.category);
    const matchesDate = !selectedDate || (event.startsAt && eventDateKey(event.startsAt, event.timeZone || 'Africa/Lagos') === selectedDate);
    return matchesSearch && matchesCategory && matchesDate;
  }), [initialEvents, search, selectedCategories, selectedDate]);

  function toggleCategory(category: string) {
    setSelectedCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : [...current, category]);
  }

  const monthLabel = new Intl.DateTimeFormat('en-NG', { month: 'long', year: 'numeric' }).format(month);

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-12 lg:px-8">
        <div className="mb-10">
          <p className="mb-3 text-xs font-black uppercase tracking-[.25em] text-primary">AnimeWonderous experiences</p>
          <h1 className="font-display text-4xl uppercase tracking-wider sm:text-5xl">Events & Meetups</h1>
          <p className="mt-2 max-w-2xl text-sm text-text-secondary">
            Find the next gathering, check its actual local start time and follow the countdown.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-3xl border border-border/60 bg-surface/80 p-6 shadow-xl">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-base uppercase tracking-wider">{monthLabel}</h2>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" aria-label="Previous month" onClick={() => setMonth((value) => new Date(value.getFullYear(), value.getMonth() - 1, 1))}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" aria-label="Next month" onClick={() => setMonth((value) => new Date(value.getFullYear(), value.getMonth() + 1, 1))}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="mb-3 grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-text-muted">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => <span key={day}>{day}</span>)}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                  if (!day) return <span key={`blank-${index}`} />;
                  const key = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const hasEvent = (eventDates.get(key) ?? 0) > 0;
                  return (
                    <button key={key} type="button" onClick={() => setSelectedDate((current) => current === key ? null : key)}
                      aria-pressed={selectedDate === key}
                      className={`relative flex aspect-square items-center justify-center rounded-xl text-xs font-semibold transition ${selectedDate === key ? 'bg-primary text-white' : hasEvent ? 'bg-primary/15 text-primary hover:bg-primary/25' : 'text-text-secondary hover:bg-surface-elevated'}`}>
                      {day}
                      {hasEvent && <span className="absolute bottom-1 h-1 w-1 rounded-full bg-current" />}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4 text-xs">
                <span className="text-text-muted">{selectedDate ? `Showing ${selectedDate}` : 'Select a highlighted day to filter'}</span>
                {selectedDate && <button onClick={() => setSelectedDate(null)} className="font-bold text-primary">Clear</button>}
              </div>
            </section>

            <section className="space-y-5 rounded-3xl border border-border/60 bg-surface/80 p-6 shadow-xl">
              <h2 className="font-display text-base uppercase tracking-wider">Filter Events</h2>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title or location"
                  className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary" />
              </div>
              {categories.map((category) => (
                <label key={category} className="flex cursor-pointer items-center gap-3 text-xs text-text-secondary">
                  <input type="checkbox" checked={selectedCategories.includes(category)} onChange={() => toggleCategory(category)} className="h-4 w-4 accent-primary" />
                  {category}
                </label>
              ))}
            </section>
          </aside>

          <section className="space-y-6 lg:col-span-8">
            <div className="flex items-center justify-between text-xs text-text-muted">
              <span>{filteredEvents.length} event{filteredEvents.length === 1 ? '' : 's'}</span>
              {(search || selectedCategories.length > 0 || selectedDate) && (
                <button onClick={() => { setSearch(''); setSelectedCategories([]); setSelectedDate(null); }} className="font-bold text-primary">Clear filters</button>
              )}
            </div>
            {filteredEvents.map((event, index) => (
              <motion.article key={event.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-surface/80 shadow-xl transition hover:border-primary/50 md:flex-row">
                <div className="relative h-52 shrink-0 overflow-hidden bg-background md:w-64 md:h-auto">
                  <img src={event.image || '/aa.png'} alt={event.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute left-4 top-4"><Badge variant="primary">{event.category}</Badge></div>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      {event.isAnnual && <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase text-primary"><Repeat2 className="h-3 w-3" /> Annual</span>}
                      <EventCountdown event={event} />
                      <span className="ml-auto text-sm font-bold text-primary">From ₦{event.price.toLocaleString()}</span>
                    </div>
                    <h2 className="mb-2 font-display text-xl uppercase tracking-wide transition-colors group-hover:text-primary">{event.title}</h2>
                    <p className="line-clamp-2 text-xs leading-relaxed text-text-secondary">{event.description}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-4">
                    <div className="space-y-2 text-xs text-text-secondary">
                      <span className="flex items-center gap-1.5"><CalendarIcon className="h-3.5 w-3.5 text-primary" /> {formatEventDate(event)}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-primary" /> {event.location}</span>
                    </div>
                    <Link href={`/events/${event.id}`}>
                      <Button size="sm" className="gap-2">View Details <ArrowRight className="h-3.5 w-3.5" /></Button>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
            {filteredEvents.length === 0 && (
              <div className="rounded-3xl border border-border bg-surface/40 p-12 text-center">
                <h2 className="font-display text-xl uppercase">No events found</h2>
                <p className="mt-2 text-sm text-text-secondary">Try another date or remove a filter.</p>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
