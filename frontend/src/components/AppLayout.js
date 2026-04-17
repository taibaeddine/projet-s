import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <div className="page-shell">
      <div className="layout">
        <header className="auth-card layout-header">
          <div className="layout-brand">
            <span className="brand-tag">Learning Planner</span>
            <h1>
              <Link to="/dashboard">AI Learning Roadmap Generator</Link>
            </h1>
            <p>Turn a topic into a practical step-by-step learning path.</p>
          </div>

          <div className="layout-meta">
            <strong>{user?.name}</strong>
            <span>{user?.email}</span>
            <span>Role: {user?.role}</span>
            <button className="button-secondary" onClick={handleLogout} type="button">
              Logout
            </button>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}

export default AppLayout;
