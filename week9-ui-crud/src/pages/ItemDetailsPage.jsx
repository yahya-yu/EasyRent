// Item details (READ one item) + the "Request to rent" form.
// If you own the item you see Edit / Delete buttons instead of the form.
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

// Number of days between two dates (e.g. 20th -> 23rd = 3 days).
function countDays(startDate, endDate) {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round((new Date(endDate) - new Date(startDate)) / oneDay);
}

export default function ItemDetailsPage({ items, user, onRequest, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');

  const item = items.find((i) => i.id === id);
  if (!item) {
    return <p>Item not found. <Link to="/browse">Back to Browse</Link></p>;
  }

  const isMine = user === item.owner;
  const days = startDate && endDate ? countDays(startDate, endDate) : 0;
  const totalPrice = days > 0 ? days * item.pricePerDay : 0;

  function handleRequest(event) {
    event.preventDefault();
    const today = new Date().toISOString().slice(0, 10);
    if (!user) return setMessage('Please log in first.');
    if (!startDate || !endDate) return setMessage('Please choose both dates.');
    if (startDate < today) return setMessage('The start date cannot be in the past.');
    if (days <= 0) return setMessage('The end date must be after the start date.');

    onRequest({
      itemId: item.id,
      itemName: item.name,
      owner: item.owner,
      startDate,
      endDate,
      totalPrice,
    });
    navigate('/requests');
  }

  function handleDelete() {
    if (window.confirm('Delete "' + item.name + '"?')) {
      onDelete(item.id);
      navigate('/my-listings');
    }
  }

  return (
    <div className="details">
      <div className="card details-main">
        {item.imageUrl ? <img src={item.imageUrl} alt={item.name} /> : <div className="no-photo big">No photo</div>}
        <div className="box">
          <h1>{item.name}</h1>
          <p className="price big-price">{item.pricePerDay} OMR / day</p>
          <p>{item.description}</p>
          <table className="info-table">
            <tbody>
              <tr><th>Category</th><td>{item.category}</td></tr>
              <tr><th>Condition</th><td>{item.condition}</td></tr>
              <tr><th>Location</th><td>{item.locationName}</td></tr>
              <tr><th>Owner</th><td>{item.owner}</td></tr>
              <tr>
                <th>Available</th>
                <td>{item.isAvailable ? <span className="tag tag-green">Yes</span> : <span className="tag tag-grey">No</span>}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card box details-side">
        {isMine ? (
          <>
            <h2>This is your item</h2>
            <Link className="btn" to={'/items/' + item.id + '/edit'}>Edit item</Link>
            <button className="btn btn-danger" onClick={handleDelete}>Delete item</button>
          </>
        ) : (
          <form className="form" onSubmit={handleRequest}>
            <h2>Request to rent</h2>
            <label>
              Start date
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </label>
            <label>
              End date
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </label>
            <div className="price-preview">
              {days > 0 ? (
                <>{days} day(s) × {item.pricePerDay} OMR = <strong>{totalPrice} OMR</strong></>
              ) : (
                'Choose dates to see the price'
              )}
            </div>
            {message && <p className="error-text">{message}</p>}
            <button className="btn" type="submit" disabled={!item.isAvailable}>
              {item.isAvailable ? 'Send request' : 'Not available'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
