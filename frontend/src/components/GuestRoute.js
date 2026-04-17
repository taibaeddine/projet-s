import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function GuestRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="page-shell auth-page">
        <div className="auth-card loader">Loading...</div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate replace to="/dashboard" />;
  }

  return children;
}

export default GuestRoute;
