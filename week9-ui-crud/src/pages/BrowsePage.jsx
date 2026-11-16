// Browse (READ): all items with search and filters.
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ItemCard from '../components/ItemCard.jsx';
import { CATEGORIES } from '../data/sampleData.js';

export default function BrowsePage({ items }) {
  // The search word can come from the address bar, e.g. /browse?q=camera
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [availableOnly, setAvailableOnly] = useState(false);

  // If you search again from the side menu while already on Browse, update the box.
  useEffect(() => {
    setSearch(searchParams.get('q') || '');
  }, [searchParams]);

  // Keep only the items that match every filter.
  const shownItems = items.filter((item) => {
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (category && item.category !== category) return false;
    if (maxPrice && item.pricePerDay > Number(maxPrice)) return false;
    if (availableOnly && !item.isAvailable) return false;
    return true;
  });

  function clearFilters() {
    setSearch('');
    setCategory('');
    setMaxPrice('');
    setAvailableOnly(false);
  }

  return (
    <div>
      <h1>Browse items</h1>

      <div className="card filters">
        <input type="text" placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input type="number" min="0" placeholder="Max price / day" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        <label className="inline">
          <input type="checkbox" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)} />
          Available only
        </label>
        <button className="btn btn-light" onClick={clearFilters}>Clear</button>
      </div>

      <p className="muted">{shownItems.length} item(s) found</p>
      <div className="grid">
        {shownItems.map((item) => <ItemCard key={item.id} item={item} />)}
      </div>
    </div>
  );
}
