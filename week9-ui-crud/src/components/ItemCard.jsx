// One item shown as a card (used on Home, Browse and Nearby).
import { Link } from 'react-router-dom';

export default function ItemCard({ item }) {
  return (
    <Link to={'/items/' + item.id} className="card item-card">
      {item.imageUrl ? (
        <img src={item.imageUrl} alt={item.name} />
      ) : (
        <div className="no-photo">No photo</div>
      )}
      <div className="item-card-body">
        <h3>{item.name}</h3>
        <p className="muted">{item.locationName}</p>
        <div className="item-card-bottom">
          <span className="price">{item.pricePerDay} OMR / day</span>
          {!item.isAvailable && <span className="tag tag-grey">Not available</span>}
        </div>
      </div>
    </Link>
  );
}
