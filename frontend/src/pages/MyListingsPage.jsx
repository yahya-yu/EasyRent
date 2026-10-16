// My Listings page: the logged-in user's items with Edit and Delete buttons.
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { deleteItem, fetchMyItems } from '../store/itemsSlice.js';
import { formatPrice } from '../utils/rentalPrice.js';

export default function MyListingsPage() {
  const dispatch = useDispatch();
  const { myItems, status, error } = useSelector((state) => state.items);

  useEffect(() => {
    dispatch(fetchMyItems());
  }, [dispatch]);

  function handleDelete(item) {
    if (window.confirm(`Delete "${item.name}"? Its rental requests will also be deleted.`)) {
      dispatch(deleteItem(item._id));
    }
  }

  return (
    <div>
      <div className="page-header">
        <h1>My listings</h1>
        <Link to="/items/new" className="button">+ Add item</Link>
      </div>

      {status === 'loading' && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {status !== 'loading' && myItems.length === 0 && <p>You have not listed any items yet.</p>}

      {myItems.length > 0 && (
        <table className="table">
          <thead>
            <tr><th>Item</th><th>Category</th><th>Price / day</th><th>Available</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {myItems.map((item) => (
              <tr key={item._id}>
                <td><Link to={`/items/${item._id}`}>{item.name}</Link></td>
                <td data-label="Category">{item.category}</td>
                <td data-label="Price / day">{formatPrice(item.pricePerDay)}</td>
                <td data-label="Available">{item.isAvailable ? 'Yes' : 'No'}</td>
                <td className="actions">
                  <Link to={`/items/${item._id}/edit`} className="button button-light">Edit</Link>
                  <button className="button-danger" onClick={() => handleDelete(item)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
