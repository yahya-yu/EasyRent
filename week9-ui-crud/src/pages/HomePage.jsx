// Home: greeting, big search box, "Add an item" card and recently added items.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ItemCard from '../components/ItemCard.jsx';

export default function HomePage({ items, user }) {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();
    navigate('/browse?q=' + encodeURIComponent(search));
  }

  return (
    <div>
      <section className="hero">
        <h1>Hi {user || 'there'}, what do you want to rent today?</h1>
        <p>Rent cameras, bikes, tools and more from people near you.</p>
        <form className="hero-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for an item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn" type="submit">Search</button>
        </form>
      </section>

      <Link to="/items/new" className="add-card">
        <strong>+ Add an item</strong>
        <span>Have something you don't use every day? Rent it out.</span>
      </Link>

      <h2>Recently added</h2>
      <div className="grid">
        {items.slice(0, 4).map((item) => <ItemCard key={item.id} item={item} />)}
      </div>
    </div>
  );
}
