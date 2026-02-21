import { Link } from 'react-router-dom';
import './Landing.css';

export function Landing() {
  return (
    <div className="landing-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Master Amharic Language</h1>
          <p className="hero-subtitle">
            Learn to read, write, and speak Amharic with our comprehensive suite of interactive learning tools
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary">
              Start Learning Free
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="features-content">
          <h2 className="features-title">Learning Apps</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⛪</div>
              <h3 className="feature-title">Sirate Kidase Tutor</h3>
              <p className="feature-description">
                Learn the liturgy of the Ethiopian Orthodox Church
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✍️</div>
              <h3 className="feature-title">Ethiopic Alphabet Tracing</h3>
              <p className="feature-description">
                Practice writing Ethiopic letters by tracing
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3 className="feature-title">Amharic Alphabet Reading</h3>
              <p className="feature-description">
                Learn to read the Amharic alphabet interactively
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Start Learning?</h2>
          <p className="cta-subtitle">
            Join thousands of students learning Amharic online
          </p>
          <Link to="/signup" className="btn btn-primary">
            Get Started Now
          </Link>
        </div>
      </div>
    </div>
  );
}
