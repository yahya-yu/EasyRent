// Register screen (design only). Real sign-up comes with the backend.
import { Link } from 'react-router-dom';

export default function RegisterPage() {
  return (
    <div className="narrow small">
      <form className="card box form">
        <h1>Create account</h1>
        <label>Name <input /></label>
        <label>Email <input type="email" /></label>
        <label>Password <input type="password" /></label>
        <button className="btn" type="button">Register</button>
        <p className="muted">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
