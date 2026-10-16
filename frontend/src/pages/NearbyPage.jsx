// Nearby Items page: uses the browser's REAL location (Geolocation API)
// and the Haversine formula to show items close to the user.
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchItems } from '../store/itemsSlice.js';
import { findNearbyItems } from '../utils/distance.js';
import ItemCard from '../components/ItemCard.jsx';

// Turns the browser's error code into a simple message.
function locationErrorMessage(error) {
  if (error.code === 1) return 'Location permission was denied. Please allow location access and try again.';
  if (error.code === 2) return 'Your location is not available right now.';
  if (error.code === 3) return 'Getting your location took too long. Please try again.';
  return 'Could not get your location.';
}

export default function NearbyPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.items.list);
  const [position, setPosition] = useState(null); // { latitude, longitude }
  const [maxKm, setMaxKm] = useState(25);
  const [message, setMessage] = useState('');

  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  function findMyLocation() {
    if (!navigator.geolocation) {
      setMessage('Your browser does not support location.');
      return;
    }
    setMessage('Getting your location...');
    navigator.geolocation.getCurrentPosition(
      (result) => {
        setPosition({ latitude: result.coords.latitude, longitude: result.coords.longitude });
        setMessage('');
      },
      (error) => setMessage(locationErrorMessage(error)),
      { timeout: 10000 }
    );
  }

  const availableItems = items.filter((item) => item.isAvailable);
  const nearbyItems = position
    ? findNearbyItems(availableItems, position.latitude, position.longitude, maxKm)
    : [];

  return (
    <div>
      <h1>Items near me</h1>
      <p className="muted">We use your device location only to calculate distances. It is not saved.</p>

      <div className="filters">
        <button onClick={findMyLocation}>Find items near me</button>
        <label htmlFor="maxKm">Within</label>
        <select id="maxKm" value={maxKm} onChange={(e) => setMaxKm(Number(e.target.value))}>
          <option value={5}>5 km</option>
          <option value={10}>10 km</option>
          <option value={25}>25 km</option>
          <option value={50}>50 km</option>
          <option value={200}>200 km</option>
        </select>
      </div>

      {message && <p className="error">{message}</p>}

      {position && (
        <>
          <p className="muted">
            Your location: {position.latitude.toFixed(4)}, {position.longitude.toFixed(4)} ·{' '}
            {nearbyItems.length} item(s) within {maxKm} km
          </p>
          <div className="item-grid">
            {nearbyItems.map((item) => (
              <ItemCard key={item._id} item={item} distanceKm={item.distanceKm} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
