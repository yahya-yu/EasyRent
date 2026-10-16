// Browse page: all items with search and filters.
// Filters live in Redux (itemsSlice.filters); filterItems() decides what to show.
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchItems, fetchCategories, setFilters, resetFilters } from '../store/itemsSlice.js';
import { filterItems } from '../utils/filterItems.js';
import ItemCard from '../components/ItemCard.jsx';

export default function BrowsePage() {
  const dispatch = useDispatch();
  const { list, categories, filters, status, error } = useSelector((state) => state.items);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    dispatch(fetchItems());
    dispatch(fetchCategories());
  }, [dispatch]);

  // When the navbar search sends us here (/browse?search=tent), copy it into the filters.
  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl !== null) dispatch(setFilters({ search: searchFromUrl }));
  }, [searchParams, dispatch]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    dispatch(setFilters({ [name]: type === 'checkbox' ? checked : value }));
  }

  const visibleItems = filterItems(list, filters);

  return (
    <div>
      <h1>Browse items</h1>

      <div className="filters">
        <input type="text" name="search" placeholder="Search by name" aria-label="Search by name"
          value={filters.search} onChange={handleChange} />

        <select name="category" aria-label="Category" value={filters.category} onChange={handleChange}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category._id} value={category.name}>{category.name}</option>
          ))}
        </select>

        <input type="number" name="maxPrice" placeholder="Max price / day" aria-label="Max price per day"
          min="0" value={filters.maxPrice} onChange={handleChange} />

        <input type="text" name="location" placeholder="Location" aria-label="Location"
          value={filters.location} onChange={handleChange} />

        <label className="inline-label">
          <input type="checkbox" name="onlyAvailable" checked={filters.onlyAvailable} onChange={handleChange} />
          Available only
        </label>

        <button type="button" className="button-light" onClick={() => dispatch(resetFilters())}>
          Clear
        </button>
      </div>

      {status === 'loading' && <p>Loading items...</p>}
      {error && <p className="error">{error}</p>}
      <p className="muted">{visibleItems.length} item(s) found</p>

      <div className="item-grid">
        {visibleItems.map((item) => <ItemCard key={item._id} item={item} />)}
      </div>
    </div>
  );
}
