// REQUIRED TEST 2: the rental form rejects an invalid date range.
// REQUIRED TEST 3: the rental price is calculated correctly for a valid period.
import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import RentalForm from '../components/RentalForm.jsx';
import { calculateTotalPrice } from '../utils/rentalPrice.js';
import { futureDate } from './helpers.js';

// Date-pickers are easiest to set with fireEvent.change in tests.
function chooseDates(start, end) {
  fireEvent.change(screen.getByLabelText('Start date'), { target: { value: start } });
  fireEvent.change(screen.getByLabelText('End date'), { target: { value: end } });
}

describe('Rental form', () => {
  it('rejects an end date that is before the start date', () => {
    const handleSubmit = vi.fn();
    render(<RentalForm pricePerDay={8} onSubmit={handleSubmit} />);

    chooseDates(futureDate(10), futureDate(5));
    fireEvent.click(screen.getByRole('button', { name: 'Send request' }));

    expect(screen.getByText('The end date must be after the start date.')).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('rejects a start date in the past', () => {
    const handleSubmit = vi.fn();
    render(<RentalForm pricePerDay={8} onSubmit={handleSubmit} />);

    chooseDates(futureDate(-2), futureDate(3));
    fireEvent.click(screen.getByRole('button', { name: 'Send request' }));

    expect(screen.getByText('The start date cannot be in the past.')).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('shows the correct total price for a valid rental period and submits it', () => {
    const handleSubmit = vi.fn();
    render(<RentalForm pricePerDay={8} onSubmit={handleSubmit} />);

    const start = futureDate(3);
    const end = futureDate(6); // 3 days later
    chooseDates(start, end);

    // 3 days x 8.00 OMR = 24.00 OMR
    expect(screen.getByText(/3 day\(s\) × 8.00 OMR =/)).toBeInTheDocument();
    expect(screen.getByText('24.00 OMR')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Send request' }));
    expect(handleSubmit).toHaveBeenCalledWith({ startDate: start, endDate: end });
  });
});

describe('calculateTotalPrice', () => {
  it('multiplies the number of days by the daily price', () => {
    expect(calculateTotalPrice(8, '2026-11-01', '2026-11-04')).toBe(24);
    expect(calculateTotalPrice(1.5, '2026-11-01', '2026-11-08')).toBe(10.5);
    // Works across a month boundary: 30 Nov -> 2 Dec = 2 days
    expect(calculateTotalPrice(5, '2026-11-30', '2026-12-02')).toBe(10);
  });
});
