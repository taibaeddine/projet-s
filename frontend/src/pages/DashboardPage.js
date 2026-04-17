import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import client from '../api/client';

const quickActions = [
  'Create a roadmap for Frontend Development',
  'Create a roadmap for Laravel API Development',
  'Create a roadmap for React',
  'Create a roadmap for Computer Science Fundamentals',
];

const suggestionRows = [
  'Create a roadmap for Frontend Development',
  'Create a roadmap for Laravel API Development',
  'Create a roadmap for React interview preparation',
  'Create a roadmap for Data Structures and Algorithms',
];

function extractTopicFromPrompt(input) {
  const cleaned = input.trim().replace(/[?.!]+$/, '');
  const patterns = [
    /(?:roadmap for|plan for|learn|study|master|focus on)\s+(.+)/i,
    /(?:become better at)\s+(.+)/i,
  ];

  for (const pattern of patterns) {
    const match = cleaned.match(pattern);

    if (match?.[1]) {
      return match[1]
        .replace(/\b(in|for)\s+\d+\s+(day|days|week|weeks|month|months)\b/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
    }
  }

  return cleaned;
}

function DashboardPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [prompt, setPrompt] = useState(searchParams.get('prompt') || '');
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const inputRef = useRef(null);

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

  useEffect(() => {
    const incomingPrompt = searchParams.get('prompt') || '';
    setPrompt(incomingPrompt);
  }, [searchParams]);

  function applyPrompt(value) {
    setPrompt(value);
    setError('');
    setSuccess('');
    inputRef.current?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!prompt.trim()) {
      setError('Please describe the roadmap you want to generate.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      setSuccess('');
      const topic = extractTopicFromPrompt(prompt);
      const { data } = await client.post('/roadmaps', {
        topic,
      });

      setSuccess('Roadmap generated successfully.');
      setPrompt('');
      setRoadmaps((current) => [data.roadmap, ...current]);
      navigate(`/roadmaps/${data.roadmap.id}`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to generate a roadmap right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="assistant-page">
      <div className="assistant-stage">
        <div className="assistant-intro">
          <span className="assistant-eyebrow">AI Tutor Workspace</span>
          <h1>How can I help you?</h1>
          <p>
            Ask for a learning roadmap, choose a starter prompt, and turn any topic into a clean
            step-by-step plan.
          </p>
        </div>

        <div className="assistant-chip-row">
          {quickActions.map((item) => (
            <button
              className={`prompt-chip ${prompt === item ? 'selected' : ''}`}
              key={item}
              onClick={() => applyPrompt(item)}
              type="button"
            >
              {item.replace('Create a roadmap for ', '')}
            </button>
          ))}
        </div>

        <div className="assistant-question-list">
          {suggestionRows.map((item) => (
            <button
              className="assistant-question"
              key={item}
              onClick={() => applyPrompt(item)}
              type="button"
            >
              <span>{item}</span>
              <span className="assistant-question-arrow">+</span>
            </button>
          ))}
        </div>

        {roadmaps.length > 0 ? (
          <div className="assistant-history">
            <div className="assistant-history-head">
              <h2>Continue learning</h2>
              <span>{roadmaps.length} roadmap{roadmaps.length === 1 ? '' : 's'}</span>
            </div>

            <div className="history-links">
              {roadmaps.slice(0, 3).map((roadmap) => (
                <Link className="history-pill" key={roadmap.id} to={`/roadmaps/${roadmap.id}`}>
                  {roadmap.title}
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {loading ? <div className="assistant-meta">Loading your saved roadmaps...</div> : null}
        {error ? <div className="status-banner error">{error}</div> : null}
        {success ? <div className="status-banner success">{success}</div> : null}
      </div>

      <div className="composer-dock">
        <div className="composer-toolbar">
          <button
            className="button-secondary toolbar-button"
            onClick={() => applyPrompt('Create a roadmap for Full Stack Web Development')}
            type="button"
          >
            Use Sample Prompt
          </button>
          {roadmaps[0] ? (
            <Link className="button-secondary toolbar-button" to={`/roadmaps/${roadmaps[0].id}`}>
              Open Latest Roadmap
            </Link>
          ) : null}
        </div>

        <form className="assistant-composer" onSubmit={handleSubmit}>
          <input
            id="assistant-prompt"
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Ask me for a roadmap, e.g. Create a roadmap for React"
            ref={inputRef}
            type="text"
            value={prompt}
          />
          <button className="button" disabled={submitting} type="submit">
            {submitting ? 'Generating...' : 'Generate'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default DashboardPage;
