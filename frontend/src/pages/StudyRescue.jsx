
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './StudyRescue.css';

function StudyRescue() {
  const [subject, setSubject] = useState('');
  const [chapter, setChapter] = useState('');
  const [score, setScore] = useState('');
  const [confidence, setConfidence] = useState('Medium');
  const [examDate, setExamDate] = useState('');
  const [results, setResults] = useState([]);

  function analyzeTopic(e) {
    e.preventDefault();

    if (!subject || !chapter || score === '' || !examDate) {
      alert('Please complete all fields.');
      return;
    }

    const numericScore = Number(score);

    if (numericScore < 0 || numericScore > 100) {
      alert('Quiz score must be between 0 and 100.');
      return;
    }

    const daysLeft = Math.ceil(
      (new Date(examDate + 'T23:59:59') - new Date()) / 86400000
    );

    let priority = 'Low';
    let recommendation = 'Revise this topic regularly.';

    if (numericScore < 50 || confidence === 'Low') {
      priority = 'High';
      recommendation = 'Study this chapter first and attempt another quiz.';
    } else if (numericScore < 75 || confidence === 'Medium') {
      priority = 'Medium';
      recommendation = 'Review important concepts and practice questions.';
    }

    if (daysLeft < 0) {
      alert('Please select an upcoming exam date.');
      return;
    }

    if (daysLeft <= 7 && priority !== 'High') {
      priority = 'High';
      recommendation = 'Your exam is approaching. Revise this topic urgently.';
    }

    const newResult = {
      id: Date.now(),
      subject,
      chapter,
      score: numericScore,
      confidence,
      daysLeft,
      priority,
      recommendation
    };

    setResults([...results, newResult]);

    setSubject('');
    setChapter('');
    setScore('');
    setConfidence('Medium');
    setExamDate('');
  }

  return (
    <div className="rescue-page">
      <header className="rescue-header">
        <Link to="/dashboard" className="rescue-logo">
          StudyMate
        </Link>
        <Link to="/dashboard" className="back-dashboard">
          ← Dashboard
        </Link>
      </header>

      <main className="rescue-container">
        <div className="rescue-heading">
          <span>SMART LEARNING ASSISTANT</span>
          <h1>Smart Study Rescue 🧠</h1>
          <p>
            Identify your weak topics and get a personalized
            study recovery recommendation.
          </p>
        </div>

        <section className="rescue-form-card">
          <h2>Analyze Your Study Performance</h2>

          <form onSubmit={analyzeTopic}>
            <label>Subject Name</label>
            <input
              type="text"
              placeholder="e.g. Computer Networks"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />

            <label>Chapter / Topic</label>
            <input
              type="text"
              placeholder="e.g. IP Addressing"
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              required
            />

            <label>Quiz Score (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="Enter score from 0 to 100"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              required
            />

            <label>Confidence Level</label>
            <select
              value={confidence}
              onChange={(e) => setConfidence(e.target.value)}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <label>Upcoming Exam Date</label>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              required
            />

            <button type="submit" className="analyze-button">
              Analyze My Weakness →
            </button>
          </form>
        </section>

        {results.length > 0 && (
          <section className="rescue-results">
            <h2>Your Study Rescue Analysis</h2>

            {results.map((item) => (
              <div className="result-card" key={item.id}>
                <div className="result-top">
                  <div>
                    <h3>{item.subject}</h3>
                    <p>{item.chapter}</p>
                  </div>

                  <span className={`priority ${item.priority.toLowerCase()}`}>
                    {item.priority} Priority
                  </span>
                </div>

                <div className="result-details">
                  <span>Quiz Score: {item.score}%</span>
                  <span>Confidence: {item.confidence}</span>
                  <span>Exam in: {item.daysLeft} days</span>
                </div>

                <div className="recommendation">
                  <strong>Recommended Action:</strong>
                  <p>{item.recommendation}</p>
                </div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default StudyRescue;
