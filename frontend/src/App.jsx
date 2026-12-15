
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import './App.css';
import Dashboard from './pages/Dashboard';
import StudyRescue from './pages/StudyRescue';

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">StudyMate</h2>
        <Link to="/login">
          <button className="login-btn">Login</button>
        </Link>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <span className="tagline">YOUR SMART STUDY COMPANION</span>
          <h1>
            Plan Smart.
            <br />
            <span>Study Better.</span>
          </h1>
          <p>
            Organize your subjects, discover your weak areas,
            and prepare for exams with a smarter study plan.
          </p>

          <Link to="/signup">
            <button className="start-btn">Get Started →</button>
          </Link>

          <div className="features">
            <span>✓ Smart Study Planner</span>
            <span>✓ Weakness Detection</span>
            <span>✓ Exam Readiness</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="study-card">
            <div className="card-icon">📚</div>
            <h3>Your Study Journey</h3>
            <p>Small steps. Big achievements.</p>
            <div className="progress">
              <div></div>
            </div>
            <span>Keep making progress!</span>
          </div>
          <div className="floating-icon">🎯</div>
          <div className="floating-icon second">✨</div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/study-rescue" element={<StudyRescue />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
