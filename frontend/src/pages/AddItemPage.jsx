// Add Item page: logged-in users publish a new listing.
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createItem, fetchCategories } from '../store/itemsSlice.js';
import ItemForm from '../components/ItemForm.jsx';

export default function AddItemPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const categories = useSelector((state) => state.items.categories);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  async function handleSubmit(values) {
    try {
      await dispatch(createItem(values)).unwrap();
      navigate('/my-listings');
    } catch (err) {
      setServerError(err.message);
    }
  }

  return (
    <div className="narrow">
      <h1>Add an item</h1>
      <ItemForm categories={categories} onSubmit={handleSubmit} submitText="Publish item"
        serverError={serverError} />
    </div>
  );
}
