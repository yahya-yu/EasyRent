// Rental date and price rules. The server uses these before saving any request.

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Turns "2026-10-20" (or a Date) into a Date at midnight UTC, or null if invalid.
export function toDateOnly(value) {
  if (!value) return null;
  const date = new Date(value);
  if (isNaN(date.getTime())) return null;
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

// Number of days between start and end. Example: 20 Oct -> 23 Oct = 3 days.
export function calculateRentalDays(startDate, endDate) {
  const start = toDateOnly(startDate);
  const end = toDateOnly(endDate);
  return Math.round((end - start) / MS_PER_DAY);
}

// Total price = number of days x price per day, rounded to 2 decimals.
export function calculateTotalPrice(pricePerDay, startDate, endDate) {
  const days = calculateRentalDays(startDate, endDate);
  return Math.round(days * pricePerDay * 100) / 100;
}

// Returns an error message, or null when the dates are acceptable.
export function validateRentalDates(startDate, endDate, today = new Date()) {
  const start = toDateOnly(startDate);
  const end = toDateOnly(endDate);

  if (!start || !end) return 'Please provide a valid start date and end date.';
  if (start < toDateOnly(today)) return 'The start date cannot be in the past.';
  if (start >= end) return 'The start date must be before the end date.';
  return null;
}

// Two date ranges overlap when each one starts before the other one ends.
export function datesOverlap(startA, endA, startB, endB) {
  return toDateOnly(startA) < toDateOnly(endB) && toDateOnly(startB) < toDateOnly(endA);
}
