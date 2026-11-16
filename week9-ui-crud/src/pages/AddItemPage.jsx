// Add Item (CREATE).
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm.jsx';

export default function AddItemPage({ onAdd }) {
  const navigate = useNavigate();

  function handleSave(item) {
    onAdd(item);
    navigate('/my-listings');
  }

  return (
    <div className="narrow">
      <h1>Add an item</h1>
      <ItemForm buttonText="Publish item" onSave={handleSave} />
    </div>
  );
}
