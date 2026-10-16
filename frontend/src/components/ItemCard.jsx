// A small card that shows one item in a list.
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/rentalPrice.js';

export default function ItemCard({ item, distanceKm }) {
  return (
    <Link to={`/items/${item._id}`} className="item-card">
      {item.imageUrl ? (
        <img src={item.imageUrl} alt={item.name} />
      ) : (
        <div className="image-placeholder">No image</div>
      )}
      <div className="item-card-body">
        <h3>{item.name}</h3>
        <p className="muted">{item.category} · {item.locationName}</p>
        <p className="price">{formatPrice(item.pricePerDay)} / day</p>
        {distanceKm !== undefined && <p className="distance">{distanceKm.toFixed(1)} km away</p>}
        {!item.isAvailable && <p className="badge badge-rejected">Not available</p>}
      </div>
    </Link>
  );
}
