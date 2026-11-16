// Item details (READ one item).
// Your own item: Edit / Delete buttons. Someone else's: the rental form (screen only for now).
import { Link, useNavigate, useParams } from 'react-router-dom';

export default function ItemDetailsPage({ items, user, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = items.find((i) => i.id === id);
  if (!item) return <p>Item not found. <Link to="/browse">Back to Browse</Link></p>;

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
              <tr><th>Available</th><td>{item.isAvailable ? 'Yes' : 'No'}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card box details-side">
        {item.owner === user ? (
          <>
            <h2>This is your item</h2>
            <Link className="btn" to={'/items/' + item.id + '/edit'}>Edit item</Link>
            <button className="btn btn-danger" onClick={handleDelete}>Delete item</button>
          </>
        ) : (
          <form className="form">
            <h2>Request to rent</h2>
            <label>Start date <input type="date" /></label>
            <label>End date <input type="date" /></label>
            <button className="btn" type="button">Send request</button>
          </form>
        )}
      </div>
    </div>
  );
}
