
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="dashboard-logo">StudyMate</h2>

        <nav>
          <Link to="/dashboard" className="active">🏠 Dashboard</Link>
          <a href="#planner">📅 Study Planner</a>
          <a href="#quiz">📝 Smart Quiz</a>
          <a href="#weakness">🧠 Weakness Detector</a>
          <a href="#progress">📊 Progress Report</a>
          <a href="#profile">👤 My Profile</a>
        </nav>

        <Link to="/" className="logout-link">↪ Logout</Link>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Ready to achieve your study goals?</p>
          </div>
          <div className="student-avatar">S</div>
        </header>

        <section className="welcome-card">
          <div>
            <h2>Hello, Student! 👋</h2>
            <p>Make today count. Your learning journey starts here.</p>
          </div>
          <span>📚</span>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span>📖</span>
            <h3>0</h3>
            <p>Total Subjects</p>
          </div>

          <div className="stat-card">
            <span>✅</span>
            <h3>0</h3>
            <p>Completed Tasks</p>
          </div>

          <div className="stat-card">
            <span>📝</span>
            <h3>0</h3>
            <p>Quizzes Attempted</p>
          </div>

          <div className="stat-card">
            <span>🎯</span>
            <h3>0%</h3>
            <p>Study Progress</p>
          </div>
        </section>

        <section className="features-section">
          <h2>Explore Your Study Tools</h2>

          <div className="feature-grid">
            <div className="feature-card" id="planner">
              <span>📅</span>
              <h3>Smart Study Planner</h3>
              <p>Organize your subjects and daily study tasks.</p>
              <button>Explore Planner →</button>
            </div>

            <div className="feature-card" id="quiz">
              <span>📝</span>
              <h3>Smart Quiz</h3>
              <p>Test your knowledge and evaluate your performance.</p>
              <button>Start Quiz →</button>
            </div>

            <div className="feature-card" id="weakness">
              <span>🧠</span>
              <h3>Weakness Detector</h3>
              <p>Discover topics that need more attention.</p>
              <Link to="/study-rescue" className="rescue-link">
  Check Weakness →
</Link>
            </div>

            <div className="feature-card" id="progress">
              <span>📊</span>
              <h3>Progress Report</h3>
              <p>Monitor your learning progress and improvements.</p>
              <button>View Progress →</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
