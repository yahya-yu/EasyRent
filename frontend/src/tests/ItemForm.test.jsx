// REQUIRED TEST 1: the add-item form rejects missing required information.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import ItemForm from '../components/ItemForm.jsx';

const categories = [
  { _id: '1', name: 'Cameras' },
  { _id: '2', name: 'Tools' },
];

describe('Add item form', () => {
  it('shows errors and does NOT submit when required fields are empty', async () => {
    const handleSubmit = vi.fn();
    render(<ItemForm categories={categories} onSubmit={handleSubmit} submitText="Publish item" />);

    await userEvent.click(screen.getByRole('button', { name: 'Publish item' }));

    expect(screen.getByText(/Item name is required/)).toBeInTheDocument();
    expect(screen.getByText('Description is required.')).toBeInTheDocument();
    expect(screen.getByText('Please choose a category.')).toBeInTheDocument();
    expect(screen.getByText('Price per day must be greater than 0.')).toBeInTheDocument();
    expect(screen.getByText('Please choose the item condition.')).toBeInTheDocument();
    expect(screen.getByText('Location is required.')).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('submits the item when every required field is filled in', async () => {
    const handleSubmit = vi.fn();
    render(<ItemForm categories={categories} onSubmit={handleSubmit} submitText="Publish item" />);

    await userEvent.type(screen.getByLabelText('Item name'), 'Electric Drill');
    await userEvent.type(screen.getByLabelText('Description'), 'Cordless drill');
    await userEvent.selectOptions(screen.getByLabelText('Category'), 'Tools');
    await userEvent.type(screen.getByLabelText('Price per day (OMR)'), '3');
    await userEvent.click(screen.getByLabelText('Good'));
    await userEvent.type(screen.getByLabelText('Location (area / city)'), 'Muscat');
    await userEvent.click(screen.getByRole('button', { name: 'Publish item' }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit.mock.calls[0][0]).toMatchObject({
      name: 'Electric Drill',
      category: 'Tools',
      pricePerDay: 3, // turned into a number
      condition: 'Good',
      isAvailable: true,
    });
  });
});
