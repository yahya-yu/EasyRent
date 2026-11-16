// Side menu (on a phone it becomes a header at the top).
// NavLink adds the "active" class to the page you are on, so it is highlighted.
import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/browse', label: 'Browse' },
  { to: '/nearby', label: 'Nearby' },
  { to: '/items/new', label: 'Add Item' },
  { to: '/my-listings', label: 'My Listings' },
  { to: '/requests', label: 'Rental Requests' },
  { to: '/about', label: 'About' },
];

export default function Sidebar({ user, onLogout }) {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();
    navigate('/browse?q=' + encodeURIComponent(search));
  }

  return (
    <aside className="sidebar">
      <Link to="/" className="logo">EasyRent</Link>

      <form className="side-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      <nav className="side-links">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === '/'}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="side-user">
        {user ? (
          <>
            <span>Hi, {user}</span>
            <button className="btn btn-light" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="btn" to="/login">Login</Link>
            <Link className="btn btn-light" to="/register">Register</Link>
          </>
        )}
      </div>
    </aside>
  );
}
