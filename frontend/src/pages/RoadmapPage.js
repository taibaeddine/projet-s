import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import client from '../api/client';

function RoadmapPage() {
  const { roadmapId } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingStepId, setUpdatingStepId] = useState(null);
  const [error, setError] = useState('');

  function buildOverview(title) {
    return `This guided plan takes you through the fundamentals, hands-on practice, and a portfolio-ready outcome for ${title}.`;
  }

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
  const progress = roadmap.steps.length === 0 ? 0 : Math.round((completedCount / roadmap.steps.length) * 100);

  return (
    <section className="roadmap-page">
      <div className="roadmap-canvas">
        <div className="roadmap-topbar">
          <Link className="roadmap-back" to="/dashboard">
            Back to AI Tutor
          </Link>
          <Link className="button-secondary roadmap-action" to="/dashboard">
            Create another roadmap
          </Link>
        </div>

        <div className="roadmap-hero">
          <span className="assistant-eyebrow">Generated Roadmap</span>
          <h1>{roadmap.title}</h1>
          <p>{buildOverview(roadmap.title)}</p>
        </div>

        <div className="roadmap-stats">
          <div className="stat-card">
            <span>Progress</span>
            <strong>{progress}%</strong>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <strong>{completedCount} / {roadmap.steps.length}</strong>
          </div>
          <div className="stat-card">
            <span>Focus</span>
            <strong>Foundations to projects</strong>
          </div>
        </div>

        {error ? <div className="status-banner error">{error}</div> : null}

        <div className="timeline-list">
          {roadmap.steps.map((step, index) => (
            <div className="timeline-step" key={step.id}>
              <div className={`timeline-marker ${step.completed ? 'completed' : ''}`}>
                {index + 1}
              </div>

              <div className="timeline-card">
                <div className="timeline-card-head">
                  <div className={`step-content ${step.completed ? 'completed' : ''}`}>
                    <strong>{step.title}</strong>
                    <span>
                      {step.completed
                        ? 'Completed'
                        : updatingStepId === step.id
                          ? 'Saving progress...'
                          : 'Mark complete when you finish this milestone'}
                    </span>
                  </div>

                  <label className="step-checkbox modern" htmlFor={`step-${step.id}`}>
                    <input
                      checked={step.completed}
                      disabled={updatingStepId === step.id}
                      id={`step-${step.id}`}
                      onChange={() => toggleStep(step)}
                      type="checkbox"
                    />
                    <span>{step.completed ? 'Done' : 'Mark done'}</span>
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RoadmapPage;
