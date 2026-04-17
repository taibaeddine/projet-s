import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import GuestRoute from './components/GuestRoute';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import RoadmapPage from './pages/RoadmapPage';
import './App.css';

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate replace to="/dashboard" />}
      />
      <Route
        path="/login"
        element={(
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        )}
      />
      <Route
        path="/register"
        element={(
          <GuestRoute>
            <RegisterPage />
          </GuestRoute>
        )}
      />
      <Route
        path="/dashboard"
        element={(
          <ProtectedRoute>
            <AppLayout>
              <DashboardPage />
            </AppLayout>
          </ProtectedRoute>
        )}
      />
      <Route
        path="/roadmaps/:roadmapId"
        element={(
          <ProtectedRoute>
            <AppLayout>
              <RoadmapPage />
            </AppLayout>
          </ProtectedRoute>
        )}
      />
      <Route
        path="*"
        element={<Navigate replace to="/dashboard" />}
      />
    </Routes>
  );
}

export default App;
