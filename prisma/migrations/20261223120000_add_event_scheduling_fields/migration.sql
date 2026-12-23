-- Event scheduling uses explicit instants while retaining the legacy display string.
ALTER TABLE "Event"
  ADD COLUMN "startsAt" TIMESTAMP(3),
  ADD COLUMN "endsAt" TIMESTAMP(3),
  ADD COLUMN "timeZone" TEXT NOT NULL DEFAULT 'Africa/Lagos',
  ADD COLUMN "isAnnual" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "seriesKey" TEXT;

-- Shibuya Fest's previously agreed edition date and published event-day hours.
-- 10:00–20:00 Africa/Lagos is stored as UTC (09:00–19:00).
UPDATE "Event"
SET
  "startsAt" = TIMESTAMP '2026-12-12 09:00:00',
  "endsAt" = TIMESTAMP '2026-12-12 19:00:00',
  "isAnnual" = true,
  "seriesKey" = 'shibuya-fest'
WHERE "id" = 'shibuya-fest-3';

-- CODEN is annual, but the current source only specifies "August 2027".
-- Keep startsAt NULL until an administrator supplies its actual day and time.
UPDATE "Event"
SET
  "isAnnual" = true,
  "seriesKey" = 'coden'
WHERE "id" = 'coden-2027';
