import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import client from '../api/client';
import AppSidebar from './AppSidebar';
import { useAuth } from '../hooks/useAuth';

function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [recentRoadmaps, setRecentRoadmaps] = useState([]);

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  useEffect(() => {
    let isMounted = true;

    async function loadRecentRoadmaps() {
      try {
        const { data } = await client.get('/roadmaps');

        if (isMounted) {
          setRecentRoadmaps(data.roadmaps.slice(0, 6));
        }
      } catch (error) {
        if (isMounted) {
          setRecentRoadmaps([]);
        }
      }
    }

    loadRecentRoadmaps();

    return () => {
      isMounted = false;
    };
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <AppSidebar onLogout={handleLogout} recentRoadmaps={recentRoadmaps} user={user} />
      <main className="app-main">{children}</main>
    </div>
  );
}

export default AppLayout;
