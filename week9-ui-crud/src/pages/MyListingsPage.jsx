// My Listings: the items I own, with Edit (UPDATE) and Delete (DELETE).
import { Link } from 'react-router-dom';
import LoginNeeded from '../components/LoginNeeded.jsx';

export default function MyListingsPage({ items, user, onDelete }) {
  if (!user) return <LoginNeeded />;

  const myItems = items.filter((item) => item.owner === user);

  function handleDelete(item) {
    if (window.confirm('Delete "' + item.name + '"?')) {
      onDelete(item.id);
    }
  }

  return (
    <div>
      <div className="page-head">
        <h1>My listings</h1>
        <Link className="btn" to="/items/new">+ Add item</Link>
      </div>

      {myItems.length === 0 ? (
        <p className="card box">You have no items yet.</p>
      ) : (
        <table className="card table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Category</th>
              <th>Price / day</th>
              <th>Available</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {myItems.map((item) => (
              <tr key={item.id}>
                <td data-label="Item"><Link to={'/items/' + item.id}>{item.name}</Link></td>
                <td data-label="Category">{item.category}</td>
                <td data-label="Price / day" className="price">{item.pricePerDay} OMR</td>
                <td data-label="Available">{item.isAvailable ? 'Yes' : 'No'}</td>
                <td className="actions">
                  <Link className="btn btn-small" to={'/items/' + item.id + '/edit'}>Edit</Link>
                  <button className="btn btn-small btn-danger" onClick={() => handleDelete(item)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
