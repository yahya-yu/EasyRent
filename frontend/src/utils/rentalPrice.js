// Frontend copy of the rental rules. It is only used to SHOW the user a price preview
// and quick error messages. The server checks everything again before saving.

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Today's date as "YYYY-MM-DD" (the same format a date-picker uses).
export function todayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

// "2026-11-01" -> "2026-11-04" = 3 days
export function calculateRentalDays(startDate, endDate) {
  const start = new Date(startDate + 'T00:00:00Z');
  const end = new Date(endDate + 'T00:00:00Z');
  return Math.round((end - start) / MS_PER_DAY);
}

export function calculateTotalPrice(pricePerDay, startDate, endDate) {
  const days = calculateRentalDays(startDate, endDate);
  return Math.round(days * pricePerDay * 100) / 100;
}

// Returns an error message, or null if the dates are fine.
// Dates in "YYYY-MM-DD" format can be compared as normal text.
export function validateRentalDates(startDate, endDate, today = todayString()) {
  if (!startDate || !endDate) return 'Please choose a start date and an end date.';
  if (startDate < today) return 'The start date cannot be in the past.';
  if (startDate >= endDate) return 'The end date must be after the start date.';
  return null;
}

export function formatPrice(amount) {
  return `${Number(amount).toFixed(2)} OMR`;
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString('en-GB', { timeZone: 'UTC' });
}
