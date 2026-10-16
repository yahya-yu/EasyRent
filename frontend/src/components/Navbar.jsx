// Top navigation bar with links and a search box.
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice.js';

export default function Navbar() {
  const [searchText, setSearchText] = useState('');
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Searching sends the user to the Browse page, e.g. /browse?search=camera
  function handleSearch(event) {
    event.preventDefault();
    navigate(`/browse?search=${encodeURIComponent(searchText.trim())}`);
    setSearchText('');
  }

  function handleLogout() {
    dispatch(logout());
    navigate('/');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">EasyRent</Link>

      <div className="nav-links">
        <NavLink to="/browse">Browse</NavLink>
        <NavLink to="/nearby">Nearby</NavLink>
        {user && <NavLink to="/items/new">Add Item</NavLink>}
        {user && <NavLink to="/my-listings">My Listings</NavLink>}
        {user && <NavLink to="/requests">Requests</NavLink>}
        <NavLink to="/about">About</NavLink>
      </div>

      <form className="nav-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search items..."
          aria-label="Search items"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="nav-user">
        {user ? (
          <>
            <span>Hi, {user.name.split(' ')[0]}</span>
            <button className="button-light" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
