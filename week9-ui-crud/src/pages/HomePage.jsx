// Home: greeting, "Add an item" card and recently added items.
import { Link } from 'react-router-dom';
import ItemCard from '../components/ItemCard.jsx';

export default function HomePage({ items, user }) {
  return (
    <div>
      <section className="hero">
        <h1>Hi {user}, what do you want to rent today?</h1>
        <p>Rent cameras, bikes, tools and more from people near you.</p>
        <Link className="btn" to="/browse">Browse items</Link>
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
