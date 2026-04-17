import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
      await register(form);
      navigate('/dashboard', { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to create your account right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-shell auth-page">
      <div className="auth-card">
        <h1>Create Account</h1>
        <p>Register to generate AI-style learning roadmaps for any topic you want to master.</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="name">Name</label>
            <input
              autoComplete="name"
              id="name"
              name="name"
              onChange={handleChange}
              required
              type="text"
              value={form.name}
            />
          </div>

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
              autoComplete="new-password"
              id="password"
              name="password"
              onChange={handleChange}
              required
              type="password"
              value={form.password}
            />
          </div>

          <div className="field-group">
            <label htmlFor="password_confirmation">Confirm Password</label>
            <input
              autoComplete="new-password"
              id="password_confirmation"
              name="password_confirmation"
              onChange={handleChange}
              required
              type="password"
              value={form.password_confirmation}
            />
          </div>

          {error ? <div className="status-banner error">{error}</div> : null}

          <div className="button-row">
            <button className="button" disabled={submitting} type="submit">
              {submitting ? 'Creating account...' : 'Register'}
            </button>
          </div>
        </form>

        <div className="auth-links">
          Already registered? <Link to="/login">Log in instead</Link>.
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
