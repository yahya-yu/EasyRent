// Edit Item page: the owner changes their own listing.
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchCategories, fetchItemById, updateItem } from '../store/itemsSlice.js';
import ItemForm from '../components/ItemForm.jsx';

export default function EditItemPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedItem: item, categories, error } = useSelector((state) => state.items);
  const user = useSelector((state) => state.auth.user);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    dispatch(fetchItemById(id));
    dispatch(fetchCategories());
  }, [dispatch, id]);

  async function handleSubmit(values) {
    try {
      await dispatch(updateItem({ id, item: values })).unwrap();
      navigate('/my-listings');
    } catch (err) {
      setServerError(err.message);
    }
  }

  if (error) return <p className="error">{error}</p>;
  if (!item || item._id !== id) return <p>Loading...</p>;
  // The server also blocks this, but we hide the form from non-owners.
  if (item.ownerId?._id !== user.id) return <p className="error">You can only edit your own listings.</p>;

  // Copy only the fields the form needs.
  const initialValues = {
    name: item.name,
    description: item.description,
    category: item.category,
    pricePerDay: item.pricePerDay,
    condition: item.condition,
    isAvailable: item.isAvailable,
    locationName: item.locationName,
    imageUrl: item.imageUrl || '',
    latitude: item.latitude,
    longitude: item.longitude,
  };

  return (
    <div className="narrow">
      <h1>Edit item</h1>
      <ItemForm initialValues={initialValues} categories={categories} onSubmit={handleSubmit}
        submitText="Save changes" serverError={serverError} />
    </div>
  );
}
