// REQUIRED TEST 4: the item search and category filter show the correct matching items.
// The real BrowsePage, Redux store and fetch flow are used; only the network is faked.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import BrowsePage from '../pages/BrowsePage.jsx';
import { createStore } from '../store/store.js';

const fakeItems = [
  { _id: 'a', name: 'Canon Camera', category: 'Cameras', pricePerDay: 8, locationName: 'Muscat', isAvailable: true },
  { _id: 'b', name: 'Camera Tripod', category: 'Cameras', pricePerDay: 2, locationName: 'Seeb', isAvailable: true },
  { _id: 'c', name: 'Electric Drill', category: 'Tools', pricePerDay: 3, locationName: 'Muscat', isAvailable: true },
  { _id: 'd', name: 'Camping Tent', category: 'Camping', pricePerDay: 5, locationName: 'Nizwa', isAvailable: true },
];

const fakeCategories = [
  { _id: '1', name: 'Cameras' },
  { _id: '2', name: 'Tools' },
  { _id: '3', name: 'Camping' },
];

// Pretend to be the Express API.
function fakeFetch(url) {
  const data = url.includes('/categories') ? fakeCategories : fakeItems;
  return Promise.resolve({ ok: true, json: () => Promise.resolve(data) });
}

function renderBrowsePage() {
  render(
    <Provider store={createStore()}>
      <MemoryRouter initialEntries={['/browse']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <BrowsePage />
      </MemoryRouter>
    </Provider>
  );
}

describe('Browse page search and filter', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn(fakeFetch));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('shows only items whose name matches the search text', async () => {
    renderBrowsePage();
    expect(await screen.findByText('Electric Drill')).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText('Search by name'), 'camera');

    expect(screen.getByText('Canon Camera')).toBeInTheDocument();
    expect(screen.getByText('Camera Tripod')).toBeInTheDocument();
    expect(screen.queryByText('Electric Drill')).not.toBeInTheDocument();
    expect(screen.queryByText('Camping Tent')).not.toBeInTheDocument();
    expect(screen.getByText('2 item(s) found')).toBeInTheDocument();
  });

  it('shows only items in the chosen category', async () => {
    renderBrowsePage();
    expect(await screen.findByText('Canon Camera')).toBeInTheDocument();
    await screen.findByRole('option', { name: 'Tools' }); // wait for categories to load

    await userEvent.selectOptions(screen.getByLabelText('Category'), 'Tools');

    expect(screen.getByText('Electric Drill')).toBeInTheDocument();
    expect(screen.queryByText('Canon Camera')).not.toBeInTheDocument();
    expect(screen.queryByText('Camping Tent')).not.toBeInTheDocument();
    expect(screen.getByText('1 item(s) found')).toBeInTheDocument();
  });
});
