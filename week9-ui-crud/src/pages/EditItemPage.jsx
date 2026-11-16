// Edit Item (UPDATE). Uses the same form as Add Item, filled with the item's data.
import { Link, useNavigate, useParams } from 'react-router-dom';
import ItemForm from '../components/ItemForm.jsx';
import LoginNeeded from '../components/LoginNeeded.jsx';

export default function EditItemPage({ items, user, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  if (!user) return <LoginNeeded />;

  const item = items.find((i) => i.id === id);
  if (!item) return <p>Item not found. <Link to="/my-listings">Back</Link></p>;
  if (item.owner !== user) return <p>You can only edit your own items.</p>;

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
