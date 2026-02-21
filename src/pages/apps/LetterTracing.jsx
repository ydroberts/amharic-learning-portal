import { Link } from 'react-router-dom';
import './Apps.css';

export function LetterTracing() {
  return (
    <div className="app-container">
      <div className="app-header">
        <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
        <h1 className="app-title">Amharic Letter Tracing</h1>
      </div>
      
      <div className="app-content">
        <div className="placeholder-message">
          <div className="placeholder-icon">✍️</div>
          <h2>Letter Tracing App</h2>
          <p>This is where your existing letter tracing app will be integrated.</p>
          <p className="instruction">
            To integrate your app: Copy your letter tracing code into this file
            at <code>/src/pages/apps/LetterTracing.jsx</code>
          </p>
        </div>
      </div>
    </div>
  );
}
