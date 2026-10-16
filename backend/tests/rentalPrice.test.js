// Backend tests for the rental date and price rules (no database needed).
import { describe, it, expect } from 'vitest';
import {
  calculateRentalDays,
  calculateTotalPrice,
  validateRentalDates,
  datesOverlap,
} from '../src/utils/rentalPrice.js';
import { validateItemData } from '../src/controllers/itemController.js';

describe('rental price rules (server)', () => {
  it('counts the days between start and end', () => {
    expect(calculateRentalDays('2026-11-01', '2026-11-04')).toBe(3);
  });

  it('calculates total price = days x price per day', () => {
    expect(calculateTotalPrice(8, '2026-11-01', '2026-11-04')).toBe(24);
    expect(calculateTotalPrice(1.5, '2026-11-01', '2026-11-08')).toBe(10.5);
  });

  it('rejects an end date before the start date', () => {
    const today = new Date('2026-10-01');
    expect(validateRentalDates('2026-11-05', '2026-11-02', today)).toMatch(/before the end date/);
  });

  it('rejects a start date in the past', () => {
    const today = new Date('2026-10-10');
    expect(validateRentalDates('2026-10-05', '2026-10-12', today)).toMatch(/past/);
  });

  it('accepts valid dates', () => {
    const today = new Date('2026-10-01');
    expect(validateRentalDates('2026-10-01', '2026-10-03', today)).toBeNull();
  });

  it('detects overlapping bookings', () => {
    expect(datesOverlap('2026-11-01', '2026-11-05', '2026-11-04', '2026-11-08')).toBe(true);
    // Ending on the day the next rental starts is allowed.
    expect(datesOverlap('2026-11-01', '2026-11-05', '2026-11-05', '2026-11-08')).toBe(false);
  });
});

describe('item validation (server)', () => {
  it('returns errors when required fields are missing', () => {
    const { errors } = validateItemData({ name: '', pricePerDay: -1 });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors).toContain('Price per day must be a number greater than 0.');
  });

  it('accepts a complete item', () => {
    const { errors, data } = validateItemData({
      name: 'Tent', description: 'Big tent', category: 'Camping',
      pricePerDay: '5', condition: 'Good', locationName: 'Muscat',
      latitude: 23.6, longitude: 58.4,
    });
    expect(errors).toEqual([]);
    expect(data.pricePerDay).toBe(5); // text "5" was turned into the number 5
  });
});
