// Add Item (CREATE).
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm.jsx';
import LoginNeeded from '../components/LoginNeeded.jsx';

export default function AddItemPage({ user, onAdd }) {
  const navigate = useNavigate();
  if (!user) return <LoginNeeded />;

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
