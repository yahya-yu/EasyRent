// Applies the Browse page search box and filters to a list of items.
export function filterItems(items, filters) {
  const search = filters.search.trim().toLowerCase();
  const location = filters.location.trim().toLowerCase();
  const maxPrice = Number(filters.maxPrice);

  return items.filter((item) => {
    if (search && !item.name.toLowerCase().includes(search)) return false;
    if (filters.category && item.category !== filters.category) return false;
    if (filters.maxPrice && item.pricePerDay > maxPrice) return false;
    if (location && !item.locationName.toLowerCase().includes(location)) return false;
    if (filters.onlyAvailable && !item.isAvailable) return false;
    return true;
  });
}
