// Login screen (design only). Real login comes with the backend.
import { Link } from 'react-router-dom';

export default function LoginPage() {
  return (
    <div className="narrow small">
      <form className="card box form">
        <h1>Login</h1>
        <label>Email <input type="email" /></label>
        <label>Password <input type="password" /></label>
        <button className="btn" type="button">Login</button>
        <p className="muted">No account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}
