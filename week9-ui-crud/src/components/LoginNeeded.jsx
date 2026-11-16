// Shown instead of a page when you must be logged in first.
import { Link } from 'react-router-dom';

export default function LoginNeeded() {
  return (
    <div className="card box">
      <h2>Please log in</h2>
      <p>You need to log in to see this page.</p>
      <Link className="btn" to="/login">Go to Login</Link>
    </div>
  );
}
