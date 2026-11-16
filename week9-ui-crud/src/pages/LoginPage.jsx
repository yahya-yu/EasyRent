// Login screen. Week 9: only checks the form in the browser.
// Week 11: will send the email + password to the server (bcrypt + JWT).
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.includes('@')) return setError('Please enter a valid email.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');

    // Use the part before "@" as the name, e.g. yahya@easyrent.com -> Yahya
    const name = email.split('@')[0];
    onLogin(name.charAt(0).toUpperCase() + name.slice(1));
    navigate('/');
  }

  return (
    <div className="narrow small">
      <form className="card box form" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="yahya@easyrent.com" />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="error-text">{error}</p>}
        <button className="btn" type="submit">Login</button>
        <p className="muted">No account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}
