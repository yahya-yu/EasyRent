// Checks the Add/Edit item form before sending it to the server.
// Returns an object like { name: 'Item name is required.' }. Empty object = no errors.
export function validateItemForm(values) {
  const errors = {};

  if (values.name.trim().length < 2) errors.name = 'Item name is required (at least 2 characters).';
  if (!values.description.trim()) errors.description = 'Description is required.';
  if (!values.category) errors.category = 'Please choose a category.';
  if (!(Number(values.pricePerDay) > 0)) errors.pricePerDay = 'Price per day must be greater than 0.';
  if (!values.condition) errors.condition = 'Please choose the item condition.';
  if (!values.locationName.trim()) errors.locationName = 'Location is required.';

  return errors;
}
