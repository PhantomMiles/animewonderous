'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { ArrowLeft, CalendarClock, CopyPlus, Save } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { adminCreateNextEventEdition, adminUpdateEventSchedule } from './actions';

type EventRecord = {
  id: string;
  title: string;
  date: string;
  startsAt: string | null;
  endsAt: string | null;
  timeZone: string;
  isAnnual: boolean;
  seriesKey: string | null;
  location: string;
};

function inputParts(value: string | null, part: 'date' | 'time') {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const options: Intl.DateTimeFormatOptions = part === 'date'
    ? { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }
    : { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' };
  const pieces = new Intl.DateTimeFormat('en-CA', options).formatToParts(date);
  const get = (type: string) => pieces.find((piece) => piece.type === type)?.value ?? '';
  return part === 'date'
    ? `${get('year')}-${get('month')}-${get('day')}`
    : `${get('hour')}:${get('minute')}`;
}

function DateFields({ prefix, initialDate = '', initialTime = '' }: {
  prefix: string; initialDate?: string; initialTime?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <label className="space-y-1.5 text-xs font-semibold text-text-secondary">
        <span>Date</span>
        <input name={`${prefix}Date`} type="date" required defaultValue={initialDate}
          className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground" />
      </label>
      <label className="space-y-1.5 text-xs font-semibold text-text-secondary">
        <span>Time (Africa/Lagos)</span>
        <input name={`${prefix}Time`} type="time" required defaultValue={initialTime}
          className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground" />
      </label>
    </div>
  );
}

export default function EventScheduleManager({ events }: { events: EventRecord[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function saveSchedule(event: EventRecord, form: HTMLFormElement) {
    const data = new FormData(form);
    startTransition(async () => {
      setMessage(null);
      try {
        await adminUpdateEventSchedule({
          eventId: event.id,
          startDate: String(data.get('startDate') ?? ''),
          startTime: String(data.get('startTime') ?? ''),
          endDate: String(data.get('endDate') ?? ''),
          endTime: String(data.get('endTime') ?? ''),
          isAnnual: data.get('isAnnual') === 'on',
        });
        setMessage(`Saved schedule for ${event.title}.`);
        router.refresh();
      } catch (error) {
        setMessage(error instanceof Error ? error.message : 'Could not save the event schedule.');
      }
    });
  }

  function createEdition(event: EventRecord, form: HTMLFormElement) {
    const data = new FormData(form);
    startTransition(async () => {
      setMessage(null);
      try {
        const result = await adminCreateNextEventEdition({
          eventId: event.id,
          startDate: String(data.get('editionDate') ?? ''),
          startTime: String(data.get('editionTime') ?? ''),
          endDate: String(data.get('editionEndDate') ?? ''),
          endTime: String(data.get('editionEndTime') ?? ''),
        });
        form.reset();
        setMessage(`Created a new edition of ${event.title} (${result.id}).`);
        router.refresh();
      } catch (error) {
        setMessage(error instanceof Error ? error.message : 'Could not create the next edition.');
      }
    });
  }

  return (
    <main className="container mx-auto min-h-screen px-4 py-10 lg:px-8">
      <div className="mb-8">
        <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to Admin
        </Link>
        <div className="mt-5 flex items-center gap-3">
          <CalendarClock className="h-7 w-7 text-primary" />
          <div>
            <h1 className="font-display text-3xl font-black uppercase">Event Scheduling</h1>
            <p className="mt-1 text-sm text-text-secondary">Manage precise event dates, times and annual editions. All times use Africa/Lagos.</p>
          </div>
        </div>
      </div>

      {message && (
        <div role="status" className="mb-6 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground">
          {message}
        </div>
      )}

      <div className="space-y-6">
        {events.map((event) => (
          <article key={event.id} className="rounded-3xl border border-border/70 bg-surface/80 p-6 shadow-xl">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold uppercase">{event.title}</h2>
                <p className="mt-1 text-xs text-text-muted">{event.location} · Current display date: {event.date}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider ${event.isAnnual ? 'bg-emerald-500/15 text-emerald-400' : 'bg-surface-elevated text-text-muted'}`}>
                {event.isAnnual ? 'Annual event' : 'One-time event'}
              </span>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); saveSchedule(event, e.currentTarget); }} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 rounded-2xl border border-border/60 bg-background/50 p-4">
                  <p className="text-xs font-black uppercase tracking-wider text-primary">Start</p>
                  <DateFields prefix="start" initialDate={inputParts(event.startsAt, 'date')} initialTime={inputParts(event.startsAt, 'time')} />
                </div>
                <div className="space-y-2 rounded-2xl border border-border/60 bg-background/50 p-4">
                  <p className="text-xs font-black uppercase tracking-wider text-primary">End</p>
                  <DateFields prefix="end" initialDate={inputParts(event.endsAt, 'date')} initialTime={inputParts(event.endsAt, 'time')} />
                </div>
              </div>
              <label className="flex items-center gap-3 text-sm text-text-secondary">
                <input type="checkbox" name="isAnnual" defaultChecked={event.isAnnual} className="h-4 w-4 accent-primary" />
                This event happens every year
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
                <p className="text-xs text-text-muted">A precise date is required for countdowns and the event calendar. Month-only dates remain un-timed until set here.</p>
                <Button type="submit" disabled={isPending} className="gap-2">
                  <Save className="h-4 w-4" /> {isPending ? 'Saving…' : 'Save schedule'}
                </Button>
              </div>
            </form>

            {event.isAnnual && (
              <form onSubmit={(e) => { e.preventDefault(); createEdition(event, e.currentTarget); }} className="mt-6 space-y-4 rounded-2xl border border-primary/25 bg-primary/5 p-4">
                <div className="flex items-center gap-2">
                  <CopyPlus className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold">Create next edition</h3>
                </div>
                <p className="text-xs leading-5 text-text-secondary">Creates a separate event record and copies the current ticket tiers and university hubs. Previous editions and their tickets remain unchanged.</p>
                <DateFields prefix="edition" />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="space-y-1.5 text-xs font-semibold text-text-secondary">
                    <span>End date</span>
                    <input name="editionEndDate" type="date" className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground" />
                  </label>
                  <label className="space-y-1.5 text-xs font-semibold text-text-secondary">
                    <span>End time (Africa/Lagos)</span>
                    <input name="editionEndTime" type="time" className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground" />
                  </label>
                </div>
                <div className="flex justify-end">
                  <Button type="submit" disabled={isPending} variant="outline" className="gap-2">
                    <CopyPlus className="h-4 w-4" /> Create separate edition
                  </Button>
                </div>
              </form>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
