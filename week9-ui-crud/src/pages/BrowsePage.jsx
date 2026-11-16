// Browse (READ): all items, with a search box and a category dropdown.
import { useState } from 'react';
import ItemCard from '../components/ItemCard.jsx';
import { CATEGORIES } from '../data/sampleData.js';

export default function BrowsePage({ items }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const shownItems = items.filter((item) => {
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (category && item.category !== category) return false;
    return true;
  });

  return (
    <div>
      <h1>Browse items</h1>

      <div className="card filters">
        <input type="text" placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid">
        {shownItems.map((item) => <ItemCard key={item.id} item={item} />)}
      </div>
    </div>
  );
}
