import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function LoginPage() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const redirectPath = location.state?.from?.pathname || '/dashboard';

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(form);
      navigate(redirectPath, { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to log in with those credentials.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-shell auth-page">
      <div className="auth-card">
        <h1>Log In</h1>
        <p>Sign in to create and manage your personalized learning roadmaps.</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input
              autoComplete="email"
              id="email"
              name="email"
              onChange={handleChange}
              required
              type="email"
              value={form.email}
            />
          </div>

          <div className="field-group">
            <label htmlFor="password">Password</label>
            <input
              autoComplete="current-password"
              id="password"
              name="password"
              onChange={handleChange}
              required
              type="password"
              value={form.password}
            />
          </div>

          {error ? <div className="status-banner error">{error}</div> : null}

          <div className="button-row">
            <button className="button" disabled={submitting} type="submit">
              {submitting ? 'Signing in...' : 'Login'}
            </button>
          </div>
        </form>

        <div className="auth-links">
          Need an account? <Link to="/register">Create one here</Link>.
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
