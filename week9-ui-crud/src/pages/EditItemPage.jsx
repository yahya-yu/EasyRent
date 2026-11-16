// Edit Item (UPDATE). Same form as Add Item, filled with the item's data.
import { Link, useNavigate, useParams } from 'react-router-dom';
import ItemForm from '../components/ItemForm.jsx';

export default function EditItemPage({ items, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = items.find((i) => i.id === id);
  if (!item) return <p>Item not found. <Link to="/my-listings">Back</Link></p>;

  function handleSave(changedItem) {
    onUpdate(changedItem);
    navigate('/my-listings');
  }

  return (
    <div className="narrow">
      <h1>Edit item</h1>
      <ItemForm startItem={item} buttonText="Save changes" onSave={handleSave} />
    </div>
  );
}
