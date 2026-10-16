// Distance between two GPS points using the Haversine formula.
// The Earth is treated as a ball with a radius of 6371 km.

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

export function distanceInKm(lat1, lon1, lat2, lon2) {
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

// Adds a "distanceKm" value to each item that has coordinates, keeps only the ones
// inside maxKm, and sorts them from nearest to farthest.
export function findNearbyItems(items, userLat, userLon, maxKm) {
  return items
    .filter((item) => item.latitude != null && item.longitude != null)
    .map((item) => ({
      ...item,
      distanceKm: distanceInKm(userLat, userLon, item.latitude, item.longitude),
    }))
    .filter((item) => item.distanceKm <= maxKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}
