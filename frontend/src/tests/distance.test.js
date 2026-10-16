// Extra test: the Haversine distance used by the Nearby page.
import { distanceInKm, findNearbyItems } from '../utils/distance.js';

describe('distance calculation', () => {
  it('calculates a known distance (Muscat to Nizwa is about 115 km in a straight line)', () => {
    const km = distanceInKm(23.588, 58.3829, 22.9333, 57.5333);
    expect(km).toBeGreaterThan(110);
    expect(km).toBeLessThan(120);
  });

  it('keeps only items inside the radius, nearest first, and skips items with no GPS', () => {
    const items = [
      { _id: 'far', latitude: 22.9333, longitude: 57.5333 },   // Nizwa
      { _id: 'near', latitude: 23.5957, longitude: 58.4209 },  // Al Khuwair
      { _id: 'nogps', latitude: null, longitude: null },
    ];
    const result = findNearbyItems(items, 23.588, 58.3829, 25);
    expect(result.map((item) => item._id)).toEqual(['near']);
    expect(result[0].distanceKm).toBeLessThan(5);
  });
});
