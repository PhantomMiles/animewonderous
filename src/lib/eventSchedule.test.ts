import { describe, expect, it } from 'vitest';
import { getEventLocalYear, setEventLocalYear } from './eventSchedule';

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
});
