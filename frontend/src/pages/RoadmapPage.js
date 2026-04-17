import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import client from '../api/client';

function RoadmapPage() {
  const { roadmapId } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingStepId, setUpdatingStepId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchRoadmap() {
      try {
        setLoading(true);
        const { data } = await client.get(`/roadmaps/${roadmapId}`);
        setRoadmap(data.roadmap);
        setError('');
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Unable to load that roadmap.');
      } finally {
        setLoading(false);
      }
    }

    fetchRoadmap();
  }, [roadmapId]);

  async function toggleStep(step) {
    try {
      setUpdatingStepId(step.id);
      const { data } = await client.patch(`/roadmaps/${roadmapId}/steps/${step.id}`, {
        completed: !step.completed,
      });
      setRoadmap(data.roadmap);
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update that step.');
    } finally {
      setUpdatingStepId(null);
    }
  }

  if (loading) {
    return <div className="content-card loader">Loading roadmap...</div>;
  }

  if (!roadmap) {
    return (
      <div className="content-card">
        <Link className="roadmap-back" to="/dashboard">
          Back to dashboard
        </Link>
        <h1>Roadmap not found</h1>
        <p>{error || 'The requested roadmap could not be loaded.'}</p>
      </div>
    );
  }

  const completedCount = roadmap.steps.filter((step) => step.completed).length;

  return (
    <section className="content-card">
      <Link className="roadmap-back" to="/dashboard">
        Back to dashboard
      </Link>

      <div className="roadmap-header">
        <div>
          <h1>{roadmap.title}</h1>
          <p>{completedCount} of {roadmap.steps.length} steps completed</p>
        </div>
      </div>

      {error ? <div className="status-banner error">{error}</div> : null}

      <div className="step-list">
        {roadmap.steps.map((step, index) => (
          <div className="step-item" key={step.id}>
            <label className="step-checkbox" htmlFor={`step-${step.id}`}>
              <input
                checked={step.completed}
                disabled={updatingStepId === step.id}
                id={`step-${step.id}`}
                onChange={() => toggleStep(step)}
                type="checkbox"
              />
            </label>

            <div className={`step-content ${step.completed ? 'completed' : ''}`}>
              <strong>Step {index + 1}: {step.title}</strong>
              <span>
                {step.completed ? 'Completed' : updatingStepId === step.id ? 'Saving...' : 'Not completed yet'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RoadmapPage;
