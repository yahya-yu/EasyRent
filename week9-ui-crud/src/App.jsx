// App: keeps all the data (items, rental requests, logged-in user)
// and gives it to the pages. All CRUD functions live here.
//
// Week 9  = screens + CRUD in the browser (data saved in localStorage).
// Week 11 = the same functions will call the Express API and Redux instead.
import { useEffect, useState } from 'react';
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
import NearbyPage from './pages/NearbyPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import { sampleItems, sampleRequests } from './data/sampleData.js';

// Reads saved data from the browser. If nothing is saved, use the starting value.
function loadSaved(key, startValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : startValue;
  } catch {
    return startValue;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // If the browser blocks saving, the site still works (data just resets on refresh).
  }
}

export default function App() {
  const [items, setItems] = useState(() => loadSaved('items', sampleItems));
  const [requests, setRequests] = useState(() => loadSaved('requests', sampleRequests));
  const [user, setUser] = useState(() => loadSaved('user', 'Yahya')); // name of the logged-in user, or null

  // Every time the data changes, save it, so a page refresh keeps it.
  useEffect(() => save('items', items), [items]);
  useEffect(() => save('requests', requests), [requests]);
  useEffect(() => save('user', user), [user]);

  // ---------- Items CRUD ----------
  // CREATE
  function addItem(newItem) {
    const item = { ...newItem, id: Date.now().toString(), owner: user };
    setItems([item, ...items]);
  }

  // UPDATE
  function updateItem(changedItem) {
    setItems(items.map((item) => (item.id === changedItem.id ? changedItem : item)));
  }

  // DELETE (also removes the rental requests for that item)
  function deleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
    setRequests(requests.filter((request) => request.itemId !== id));
  }

  // ---------- Rental requests CRUD ----------
  function addRequest(newRequest) {
    const request = { ...newRequest, id: 'r' + Date.now(), renter: user, status: 'pending' };
    setRequests([request, ...requests]);
  }

  function changeRequestStatus(id, status) {
    setRequests(requests.map((request) => (request.id === id ? { ...request, status } : request)));
  }

  function cancelRequest(id) {
    setRequests(requests.filter((request) => request.id !== id));
  }

  // Puts the sample data back (useful before showing the teacher).
  function resetData() {
    setItems(sampleItems);
    setRequests(sampleRequests);
    setUser('Yahya');
  }

  return (
    <div className="layout">
      <Sidebar user={user} onLogout={() => setUser(null)} />

      <main className="content">
        <Routes>
          <Route path="/" element={<HomePage items={items} user={user} />} />
          <Route path="/browse" element={<BrowsePage items={items} />} />
          <Route path="/nearby" element={<NearbyPage items={items} />} />
          <Route path="/about" element={<AboutPage onReset={resetData} />} />
          <Route path="/login" element={<LoginPage onLogin={setUser} />} />
          <Route path="/register" element={<RegisterPage onLogin={setUser} />} />
          <Route
            path="/items/new"
            element={<AddItemPage user={user} onAdd={addItem} />}
          />
          <Route
            path="/items/:id"
            element={<ItemDetailsPage items={items} user={user} onRequest={addRequest} onDelete={deleteItem} />}
          />
          <Route
            path="/items/:id/edit"
            element={<EditItemPage items={items} user={user} onUpdate={updateItem} />}
          />
          <Route
            path="/my-listings"
            element={<MyListingsPage items={items} user={user} onDelete={deleteItem} />}
          />
          <Route
            path="/requests"
            element={
              <RentalRequestsPage
                requests={requests}
                user={user}
                onChangeStatus={changeRequestStatus}
                onCancel={cancelRequest}
              />
            }
          />
          <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
        </Routes>
      </main>
    </div>
  );
}
