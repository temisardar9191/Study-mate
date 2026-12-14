
import { Link } from 'react-router-dom';
import './Auth.css';

function Signup() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-logo">StudyMate</h2>
        <h1>Create Account</h1>
        <p className="auth-subtitle">
          Start planning your success today.
        </p>

        <form>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Create a password" required />

          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm your password" required />

          <button type="submit" className="auth-button">
            Create Account
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <Link to="/" className="back-home">← Back to Home</Link>
      </div>
    </div>
  );
}

export default Signup;
