// Rental request form with two date-pickers and a live price preview.
import { useState } from 'react';
import {
  calculateRentalDays,
  calculateTotalPrice,
  formatPrice,
  todayString,
  validateRentalDates,
} from '../utils/rentalPrice.js';

export default function RentalForm({ pricePerDay, onSubmit }) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState('');

  // Only show a price when both dates are chosen and valid.
  const datesAreValid = validateRentalDates(startDate, endDate) === null;
  const days = datesAreValid ? calculateRentalDays(startDate, endDate) : 0;
  const total = datesAreValid ? calculateTotalPrice(pricePerDay, startDate, endDate) : 0;

  function handleSubmit(event) {
    event.preventDefault();
    const dateError = validateRentalDates(startDate, endDate);
    if (dateError) {
      setError(dateError);
      return;
    }
    setError('');
    onSubmit({ startDate, endDate });
  }

  return (
    <form className="form rental-form" onSubmit={handleSubmit} noValidate>
      <h3>Request to rent</h3>

      <label htmlFor="startDate">Start date</label>
      <input id="startDate" type="date" min={todayString()} value={startDate}
        onChange={(e) => setStartDate(e.target.value)} />

      <label htmlFor="endDate">End date</label>
      <input id="endDate" type="date" min={startDate || todayString()} value={endDate}
        onChange={(e) => setEndDate(e.target.value)} />

      {datesAreValid && (
        <p className="price-preview">
          {days} day(s) × {formatPrice(pricePerDay)} = <strong>{formatPrice(total)}</strong>
        </p>
      )}

      {error && <p className="error">{error}</p>}
      <button type="submit">Send request</button>
    </form>
  );
}
