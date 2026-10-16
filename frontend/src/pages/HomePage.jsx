// Home page: introduction, search bar and the most recently added items.
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchItems } from '../store/itemsSlice.js';
import ItemCard from '../components/ItemCard.jsx';

export default function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, status, error } = useSelector((state) => state.items);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  function handleSearch(event) {
    event.preventDefault();
    navigate(`/browse?search=${encodeURIComponent(searchText.trim())}`);
  }

  // The server sends the newest items first, so the first 6 are the most recent.
  const recentItems = list.slice(0, 6);

  return (
    <div>
      <section className="hero">
        <h1>EasyRent</h1>
        <p>Need something for a few days? Rent it from people in your community instead of buying it.</p>
        <form className="hero-search" onSubmit={handleSearch}>
          <input type="text" placeholder="What do you need? e.g. camera, tent, drill"
            aria-label="Search for an item" value={searchText}
            onChange={(e) => setSearchText(e.target.value)} />
          <button type="submit">Search</button>
        </form>
      </section>

      <h2>Recently added</h2>
      {status === 'loading' && <p>Loading items...</p>}
      {error && <p className="error">{error}</p>}
      <div className="item-grid">
        {recentItems.map((item) => <ItemCard key={item._id} item={item} />)}
      </div>
    </div>
  );
}
