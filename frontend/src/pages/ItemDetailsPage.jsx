// Item details page: all information about one item + the rental request form.
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { fetchItemById } from '../store/itemsSlice.js';
import { createRentalRequest } from '../store/rentalRequestsSlice.js';
import RentalForm from '../components/RentalForm.jsx';
import { formatPrice } from '../utils/rentalPrice.js';

export default function ItemDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedItem: item, status, error } = useSelector((state) => state.items);
  const user = useSelector((state) => state.auth.user);
  const [requestMessage, setRequestMessage] = useState('');
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    dispatch(fetchItemById(id));
  }, [dispatch, id]);

  async function handleRentalSubmit({ startDate, endDate }) {
    setRequestMessage('');
    setRequestError('');
    try {
      // unwrap() gives us the server's answer, or throws the server's error message.
      const request = await dispatch(createRentalRequest({ itemId: id, startDate, endDate })).unwrap();
      setRequestMessage(`Request sent! Total price calculated by the server: ${formatPrice(request.totalPrice)}`);
    } catch (err) {
      setRequestError(err.message);
    }
  }

  if (status === 'loading' || (!item && !error)) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  const isOwner = user && item.ownerId?._id === user.id;

  return (
    <div className="details">
      <div className="details-main">
        {item.imageUrl ? (
          <img className="details-image" src={item.imageUrl} alt={item.name} />
        ) : (
          <div className="image-placeholder details-image">No image</div>
        )}
        <h1>{item.name}</h1>
        <p className="price">{formatPrice(item.pricePerDay)} / day</p>
        <p>{item.description}</p>

        <table className="info-table">
          <tbody>
            <tr><th>Category</th><td>{item.category}</td></tr>
            <tr><th>Condition</th><td>{item.condition}</td></tr>
            <tr><th>Availability</th><td>{item.isAvailable ? 'Available' : 'Not available'}</td></tr>
            <tr><th>Owner</th><td>{item.ownerId?.name}</td></tr>
            <tr><th>Location</th><td>{item.locationName}</td></tr>
          </tbody>
        </table>
      </div>

      <div className="details-side">
        {isOwner && (
          <p>This is your item. <Link to={`/items/${item._id}/edit`}>Edit listing</Link></p>
        )}
        {!user && <p><Link to="/login">Log in</Link> to request this item.</p>}
        {user && !isOwner && item.isAvailable && (
          <RentalForm pricePerDay={item.pricePerDay} onSubmit={handleRentalSubmit} />
        )}
        {user && !isOwner && !item.isAvailable && <p>This item is not available right now.</p>}
        {requestMessage && <p className="success">{requestMessage}</p>}
        {requestError && <p className="error">{requestError}</p>}
      </div>
    </div>
  );
}
