// App: keeps the list of items and the CRUD functions,
// and shows the side menu + the pages.
//
// Week 9  = screens + item CRUD in React (data resets when you refresh).
// Week 11 = Redux + Express + MongoDB.
import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import HomePage from './pages/HomePage.jsx';
import BrowsePage from './pages/BrowsePage.jsx';
import ItemDetailsPage from './pages/ItemDetailsPage.jsx';
import AddItemPage from './pages/AddItemPage.jsx';
import EditItemPage from './pages/EditItemPage.jsx';
import MyListingsPage from './pages/MyListingsPage.jsx';
import RentalRequestsPage from './pages/RentalRequestsPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import { sampleItems } from './data/sampleData.js';

// No real login yet, so we pretend Yahya is logged in.
const user = 'Yahya';

export default function App() {
  const [items, setItems] = useState(sampleItems);

  // CREATE
  function addItem(newItem) {
    const item = { ...newItem, id: Date.now().toString(), owner: user };
    setItems([item, ...items]);
  }

  // UPDATE
  function updateItem(changedItem) {
    setItems(items.map((item) => (item.id === changedItem.id ? changedItem : item)));
  }

  // DELETE
  function deleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  return (
    <div className="layout">
      <Sidebar user={user} />

      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage items={items} user={user} />} />
          <Route path="/browse" element={<BrowsePage items={items} />} />
          <Route path="/items/new" element={<AddItemPage onAdd={addItem} />} />
          <Route path="/items/:id" element={<ItemDetailsPage items={items} user={user} onDelete={deleteItem} />} />
          <Route path="/items/:id/edit" element={<EditItemPage items={items} onUpdate={updateItem} />} />
          <Route path="/my-listings" element={<MyListingsPage items={items} user={user} onDelete={deleteItem} />} />
          <Route path="/requests" element={<RentalRequestsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
        </Routes>
      </main>
    </div>
  );
}
