// The form used by BOTH the Add Item and Edit Item pages.
// Controls used: TextBox, Dropdown, Radio buttons, Checkbox, Button.
import { useState } from 'react';
import { validateItemForm } from '../utils/validateItemForm.js';

const CONDITIONS = ['New', 'Like New', 'Good', 'Fair'];

export const emptyItem = {
  name: '',
  description: '',
  category: '',
  pricePerDay: '',
  condition: '',
  isAvailable: true,
  locationName: '',
  imageUrl: '',
  latitude: null,
  longitude: null,
};

export default function ItemForm({ initialValues = emptyItem, categories, onSubmit, submitText, serverError }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [locationMessage, setLocationMessage] = useState('');

  // One change handler for every input. Checkboxes use "checked" instead of "value".
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setValues({ ...values, [name]: type === 'checkbox' ? checked : value });
  }

  // Real GPS location from the browser (the user must allow it).
  function fillMyLocation() {
    if (!navigator.geolocation) {
      setLocationMessage('Your browser does not support location.');
      return;
    }
    setLocationMessage('Getting your location...');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setValues((current) => ({
          ...current,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));
        setLocationMessage('Location saved from your device.');
      },
      () => setLocationMessage('Could not get your location. Permission may have been denied.')
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    const formErrors = validateItemForm(values);
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) return; // stop: show errors, do not submit

    onSubmit({ ...values, pricePerDay: Number(values.pricePerDay) });
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Item name</label>
      <input id="name" name="name" type="text" value={values.name} onChange={handleChange} />
      {errors.name && <p className="error">{errors.name}</p>}

      <label htmlFor="description">Description</label>
      <textarea id="description" name="description" rows="4" value={values.description} onChange={handleChange} />
      {errors.description && <p className="error">{errors.description}</p>}

      <label htmlFor="category">Category</label>
      <select id="category" name="category" value={values.category} onChange={handleChange}>
        <option value="">-- Choose a category --</option>
        {categories.map((category) => (
          <option key={category._id} value={category.name}>{category.name}</option>
        ))}
      </select>
      {errors.category && <p className="error">{errors.category}</p>}

      <label htmlFor="pricePerDay">Price per day (OMR)</label>
      <input id="pricePerDay" name="pricePerDay" type="number" min="0" step="0.5"
        value={values.pricePerDay} onChange={handleChange} />
      {errors.pricePerDay && <p className="error">{errors.pricePerDay}</p>}

      <fieldset>
        <legend>Condition</legend>
        {CONDITIONS.map((condition) => (
          <label key={condition} className="inline-label">
            <input type="radio" name="condition" value={condition}
              checked={values.condition === condition} onChange={handleChange} />
            {condition}
          </label>
        ))}
      </fieldset>
      {errors.condition && <p className="error">{errors.condition}</p>}

      <label className="inline-label">
        <input type="checkbox" name="isAvailable" checked={values.isAvailable} onChange={handleChange} />
        This item is available for rent
      </label>

      <label htmlFor="locationName">Location (area / city)</label>
      <input id="locationName" name="locationName" type="text" placeholder="e.g. Al Khuwair, Muscat"
        value={values.locationName} onChange={handleChange} />
      {errors.locationName && <p className="error">{errors.locationName}</p>}

      <div className="location-box">
        <button type="button" className="button-light" onClick={fillMyLocation}>
          Use my current location
        </button>
        {values.latitude != null ? (
          <span className="muted">
            GPS: {Number(values.latitude).toFixed(4)}, {Number(values.longitude).toFixed(4)}
          </span>
        ) : (
          <span className="muted">No GPS location (item will not appear on the Nearby page)</span>
        )}
        {locationMessage && <p className="muted">{locationMessage}</p>}
      </div>

      <label htmlFor="imageUrl">Image URL (optional)</label>
      <input id="imageUrl" name="imageUrl" type="text" placeholder="https://..."
        value={values.imageUrl} onChange={handleChange} />

      {serverError && <p className="error">{serverError}</p>}
      <button type="submit">{submitText}</button>
    </form>
  );
}
