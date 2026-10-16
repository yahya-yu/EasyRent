// App: the navigation bar plus the list of pages (routes).
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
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

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/nearby" element={<NearbyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/items/new" element={<ProtectedRoute><AddItemPage /></ProtectedRoute>} />
          <Route path="/items/:id" element={<ItemDetailsPage />} />
          <Route path="/items/:id/edit" element={<ProtectedRoute><EditItemPage /></ProtectedRoute>} />
          <Route path="/my-listings" element={<ProtectedRoute><MyListingsPage /></ProtectedRoute>} />
          <Route path="/requests" element={<ProtectedRoute><RentalRequestsPage /></ProtectedRoute>} />
          <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
        </Routes>
      </main>
      <footer className="footer">EasyRent · CSSE4103 college project · 2026</footer>
    </>
  );
}
