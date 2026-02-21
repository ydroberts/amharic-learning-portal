import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

export function Dashboard() {
  const { user, userData, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const apps = [
    {
      id: 'sirate-kidase',
      name: 'Sirate Kidase Tutor',
      description: 'Learn the liturgy of the Ethiopian Orthodox Church',
      url: 'https://sirate-kidase-tutor.vercel.app/',
      icon: '⛪',
      available: true,
      external: true
    },
    {
      id: 'alphabet-tracing',
      name: 'Ethiopic Alphabet Tracing',
      description: 'Practice writing Ethiopic letters by tracing',
      url: 'https://ethiopic-alphabet-tracing.vercel.app/',
      icon: '✍️',
      available: true,
      external: true
    },
    {
      id: 'alphabet-reading',
      name: 'Amharic Alphabet Reading',
      description: 'Learn to read the Amharic alphabet interactively',
      url: 'https://amharic-alphabet-reading.vercel.app/',
      icon: '📚',
      available: true,
      external: true
    }
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="header-title">Amharic Learning Portal</h1>
          <div className="header-actions">
            <span className="user-greeting">
              Hello, {userData?.displayName || user?.email}
            </span>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h2 className="welcome-title">Welcome to Your Learning Portal</h2>
          <p className="welcome-text">
            Choose an app below to start your Amharic learning journey
          </p>
        </div>

        {/* Apps Grid */}
        <div className="apps-section">
          <h2 className="section-title">Learning Apps</h2>
          <div className="apps-grid">
            {apps.map((app) => (
              <div key={app.id} className="app-card">
                <div className="app-icon">{app.icon}</div>
                <h3 className="app-title">{app.name}</h3>
                <p className="app-description">{app.description}</p>
                
                {app.available ? (
                  app.external ? (
                    <a href={app.url} target="_blank" rel="noopener noreferrer" className="btn btn-launch">
                      Launch App
                    </a>
                  ) : (
                    <Link to={app.path} className="btn btn-launch">
                      Launch App
                    </Link>
                  )
                ) : (
                  <div className="btn btn-coming-soon">
                    Coming Soon
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
