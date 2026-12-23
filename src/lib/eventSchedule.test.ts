import { describe, expect, it } from 'vitest';
import { getEventLocalYear, getNextEventEditionTitle, setEventLocalYear } from './eventSchedule';

describe('annual event calendar dates', () => {
  it('keeps the local event date and time when moving to the next year', () => {
    // 12:00 in Africa/Lagos (UTC+1).
    const original = new Date('2026-12-13T11:00:00.000Z');
    const nextYear = setEventLocalYear(original, 2027, 'Africa/Lagos');

    expect(nextYear.toISOString()).toBe('2027-12-13T11:00:00.000Z');
    expect(getEventLocalYear(nextYear, 'Africa/Lagos')).toBe(2027);
  });

  it('clamps February 29 to February 28 in a non-leap year', () => {
    const leapDay = new Date('2024-02-29T11:30:00.000Z');
    const nextYear = setEventLocalYear(leapDay, 2025, 'Africa/Lagos');

    expect(nextYear.toISOString()).toBe('2025-02-28T11:30:00.000Z');
  });

  it('can still produce February 29 when the requested year is a leap year', () => {
    const leapDay = new Date('2024-02-29T11:30:00.000Z');
    const nextLeapYear = setEventLocalYear(leapDay, 2028, 'Africa/Lagos');

    expect(nextLeapYear.toISOString()).toBe('2028-02-29T11:30:00.000Z');
  });
  it('increments numbered event editions while preserving the event name', () => {
    expect(getNextEventEditionTitle('Shibuya Fest 3.0')).toBe('Shibuya Fest 4.0');
    expect(getNextEventEditionTitle('Shibuya Fest 4.0')).toBe('Shibuya Fest 5.0');
    expect(getNextEventEditionTitle('Shibuya Fest 5.0')).toBe('Shibuya Fest 6.0');
  });

  it('leaves event titles without a numbered edition suffix unchanged', () => {
    expect(getNextEventEditionTitle('CODEN (Call of Duty Enugu)')).toBe('CODEN (Call of Duty Enugu)');
  });
});
