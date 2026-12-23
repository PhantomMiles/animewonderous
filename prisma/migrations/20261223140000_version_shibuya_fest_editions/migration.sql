-- Preserve the completed third edition as Shibuya Fest 3.0.
-- If the automatic rollover already created the next edition, rename it to 4.0.
-- Any later generated editions follow the same sequence (5.0, 6.0, ...).
WITH numbered_editions AS (
  SELECT
    "id",
    ROW_NUMBER() OVER (
      ORDER BY "startsAt" ASC NULLS LAST, "createdAt" ASC, "id" ASC
    ) AS edition_number
  FROM "Event"
  WHERE "seriesKey" = 'shibuya-fest'
    AND "isAnnual" = TRUE
    AND "startsAt" IS NOT NULL
)
UPDATE "Event" AS event
SET "title" = 'Shibuya Fest ' || (3 + numbered_editions.edition_number - 1)::text || '.0'
FROM numbered_editions
WHERE event."id" = numbered_editions."id"
  AND numbered_editions.edition_number >= 2;
