// Nearby screen. Week 9: the screen only (design).
// Week 13: the real location (Geolocation API + distance in km) will be added here.
import ItemCard from '../components/ItemCard.jsx';

export default function NearbyPage({ items }) {
  return (
    <div>
      <h1>Items near me</h1>
      <div className="card box nearby-bar">
        <button className="btn" onClick={() => alert('Location will be added in Week 13.')}>
          Find items near me
        </button>
        <select defaultValue="10">
          <option value="5">Within 5 km</option>
          <option value="10">Within 10 km</option>
          <option value="25">Within 25 km</option>
        </select>
        <span className="muted">Distances will show here after the location step (Week 13).</span>
      </div>
      <div className="grid">
        {items.filter((i) => i.isAvailable).map((item) => <ItemCard key={item.id} item={item} />)}
      </div>
    </div>
  );
}
