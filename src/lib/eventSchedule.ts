const DEFAULT_EVENT_TIME_ZONE = 'Africa/Lagos';

type ZonedDateParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
};

function getZonedDateParts(value: Date, timeZone: string): ZonedDateParts {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(value);

  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);

  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour'),
    minute: get('minute'),
    second: get('second'),
  };
}

/**
 * Returns the calendar year an instant falls in for the event's local timezone.
 */
export function getEventLocalYear(value: Date, timeZone = DEFAULT_EVENT_TIME_ZONE): number {
  return getZonedDateParts(value, timeZone).year;
}

/**
 * Moves an instant to a specific calendar year while preserving its local
 * month, day and clock time in the event timezone. Dates such as February 29
 * are clamped to the final valid day in the target year.
 */
export function setEventLocalYear(
  value: Date,
  targetYear: number,
  timeZone = DEFAULT_EVENT_TIME_ZONE,
): Date {
  const local = getZonedDateParts(value, timeZone);
  const lastDayOfTargetMonth = new Date(Date.UTC(targetYear, local.month, 0)).getUTCDate();
  const day = Math.min(local.day, lastDayOfTargetMonth);
  const milliseconds = value.getUTCMilliseconds();

  // Interpret the desired wall-clock values as UTC, then iteratively correct
  // for the target timezone's offset. This avoids relying on the server's TZ.
  const desiredWallClock = Date.UTC(
    targetYear,
    local.month - 1,
    day,
    local.hour,
    local.minute,
    local.second,
    milliseconds,
  );
  let candidate = desiredWallClock;

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const rendered = getZonedDateParts(new Date(candidate), timeZone);
    const renderedWallClock = Date.UTC(
      rendered.year,
      rendered.month - 1,
      rendered.day,
      rendered.hour,
      rendered.minute,
      rendered.second,
      milliseconds,
    );
    const correction = desiredWallClock - renderedWallClock;
    if (correction === 0) break;
    candidate += correction;
  }

  return new Date(candidate);
}

/**
 * Advances a numbered event edition title (for example, Shibuya Fest 4.0
 * becomes Shibuya Fest 5.0). Titles without a numeric .0 edition suffix
 * remain unchanged, so events such as CODEN keep their existing name.
 */
export function getNextEventEditionTitle(title: string): string {
  const match = title.match(/^(.*?)(\\d+)\\.0$/);
  if (!match) return title;

  const prefix = match[1];
  const edition = Number(match[2]);
  if (!Number.isSafeInteger(edition)) return title;

  return `${prefix}${edition + 1}.0`;
}

export function formatEventDateLabel(value: Date, timeZone = DEFAULT_EVENT_TIME_ZONE): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone,
  }).format(value);
}
