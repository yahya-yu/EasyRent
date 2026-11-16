// The form for adding AND editing an item.
// It uses all the main form controls: text box, text area, dropdown,
// number box, radio buttons and a checkbox.
import { useState } from 'react';
import { CATEGORIES, CONDITIONS } from '../data/sampleData.js';

const emptyItem = {
  name: '',
  description: '',
  category: '',
  pricePerDay: '',
  condition: 'Good',
  isAvailable: true,
  locationName: '',
  imageUrl: '',
};

// Checks the form and returns a list of problems (empty list = all good).
function checkForm(item) {
  const errors = [];
  if (item.name.trim() === '') errors.push('Please enter the item name.');
  if (item.description.trim() === '') errors.push('Please enter a description.');
  if (item.category === '') errors.push('Please choose a category.');
  if (item.pricePerDay === '' || Number(item.pricePerDay) <= 0) errors.push('Price per day must be more than 0.');
  if (item.locationName.trim() === '') errors.push('Please enter a location.');
  return errors;
}

export default function ItemForm({ startItem = emptyItem, buttonText, onSave }) {
  const [item, setItem] = useState(startItem);
  const [errors, setErrors] = useState([]);

  // One function for every input: it uses the input's "name" to know what to change.
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setItem({ ...item, [name]: type === 'checkbox' ? checked : value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const problems = checkForm(item);
    setErrors(problems);
    if (problems.length === 0) {
      onSave({ ...item, pricePerDay: Number(item.pricePerDay) });
    }
  }

  return (
    <form className="card box form" onSubmit={handleSubmit}>
      {errors.length > 0 && (
        <ul className="error-box">
          {errors.map((error) => <li key={error}>{error}</li>)}
        </ul>
      )}

      <label>
        Item name
        <input name="name" value={item.name} onChange={handleChange} placeholder="e.g. Canon camera" />
      </label>

      <label>
        Description
        <textarea name="description" rows="3" value={item.description} onChange={handleChange} />
      </label>

      <div className="row">
        <label>
          Category
          <select name="category" value={item.category} onChange={handleChange}>
            <option value="">-- choose --</option>
            {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>

        <label>
          Price per day (OMR)
          <input name="pricePerDay" type="number" min="0" step="0.5" value={item.pricePerDay} onChange={handleChange} />
        </label>
      </div>

      <fieldset>
        <legend>Condition</legend>
        {CONDITIONS.map((condition) => (
          <label key={condition} className="inline">
            <input
              type="radio"
              name="condition"
              value={condition}
              checked={item.condition === condition}
              onChange={handleChange}
            />
            {condition}
          </label>
        ))}
      </fieldset>

      <label className="inline">
        <input type="checkbox" name="isAvailable" checked={item.isAvailable} onChange={handleChange} />
        Available for rent
      </label>

      <label>
        Location
        <input name="locationName" value={item.locationName} onChange={handleChange} placeholder="e.g. Al Khuwair, Muscat" />
      </label>

      <label>
        Picture link (optional)
        <input name="imageUrl" value={item.imageUrl} onChange={handleChange} placeholder="/images/camera.jpg or https://..." />
      </label>

      <button className="btn" type="submit">{buttonText}</button>
    </form>
  );
}
