import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import client from '../api/client';

function DashboardPage() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function fetchRoadmaps() {
      try {
        setLoading(true);
        const { data } = await client.get('/roadmaps');
        setRoadmaps(data.roadmaps);
        setError('');
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Unable to load your roadmaps.');
      } finally {
        setLoading(false);
      }
    }

    fetchRoadmaps();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!topic.trim()) {
      setError('Please enter a topic to generate a roadmap.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      setSuccess('');
      const { data } = await client.post('/roadmaps', {
        topic,
      });

      setSuccess('Roadmap generated successfully.');
      setTopic('');
      setRoadmaps((current) => [data.roadmap, ...current]);
      navigate(`/roadmaps/${data.roadmap.id}`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to generate a roadmap right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="content-grid">
      <section className="content-card">
        <h1>Create a New Roadmap</h1>
        <p>Enter any topic and the backend will generate a practical learning sequence for you.</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="topic">Learning topic</label>
            <input
              id="topic"
              onChange={(event) => setTopic(event.target.value)}
              placeholder="Example: React, Laravel, Data Structures"
              required
              type="text"
              value={topic}
            />
          </div>

          {error ? <div className="status-banner error">{error}</div> : null}
          {success ? <div className="status-banner success">{success}</div> : null}

          <div className="button-row">
            <button className="button" disabled={submitting} type="submit">
              {submitting ? 'Generating roadmap...' : 'Create Roadmap'}
            </button>
          </div>
        </form>
      </section>

      <aside className="list-card">
        <h2>Your Roadmaps</h2>
        <p>Jump back into any roadmap you already created.</p>

        {loading ? <div className="loader">Loading roadmaps...</div> : null}

        {!loading && roadmaps.length === 0 ? (
          <div className="empty-state">No roadmaps yet. Create your first one from the form.</div>
        ) : null}

        <div className="roadmap-list">
          {roadmaps.map((roadmap) => (
            <div className="roadmap-list-item" key={roadmap.id}>
              <Link to={`/roadmaps/${roadmap.id}`}>
                <h3>{roadmap.title}</h3>
                <span>{roadmap.steps.length} learning steps</span>
              </Link>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default DashboardPage;
