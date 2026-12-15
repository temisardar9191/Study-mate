
import { Link } from 'react-router-dom';
import './Auth.css';

function Login() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-logo">StudyMate</h2>
        <h1>Welcome Back!</h1>
        <p className="auth-subtitle">
          Login to continue your learning journey.
        </p>

        <form>
          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>

        <Link to="/" className="back-home">← Back to Home</Link>
      </div>
    </div>
  );
}

export default Login;
