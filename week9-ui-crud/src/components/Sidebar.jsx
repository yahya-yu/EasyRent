// Side menu (on a phone it becomes a header at the top).
// NavLink highlights the page you are on.
import { NavLink, Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/browse', label: 'Browse' },
  { to: '/items/new', label: 'Add Item' },
  { to: '/my-listings', label: 'My Listings' },
  { to: '/requests', label: 'Rental Requests' },
  { to: '/about', label: 'About' },
];

export default function Sidebar({ user }) {
  return (
    <aside className="sidebar">
      <Link to="/" className="logo">EasyRent</Link>

      <nav className="side-links">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === '/'}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="side-user">
        <span>Hi, {user}</span>
        <Link className="btn btn-light" to="/login">Login</Link>
      </div>
    </aside>
  );
}
