import { Link, NavLink } from 'react-router-dom';

const starterPrompts = [
  {
    label: 'Frontend Path',
    prompt: 'Create a roadmap for Frontend Development',
  },
  {
    label: 'Laravel API',
    prompt: 'Create a roadmap for Laravel API Development',
  },
  {
    label: 'React Basics',
    prompt: 'Create a roadmap for React',
  },
  {
    label: 'Data Structures',
    prompt: 'Create a roadmap for Data Structures',
  },
];

function SparkIcon() {
  return (
    <svg aria-hidden="true" className="sidebar-icon-svg" viewBox="0 0 20 20">
      <path d="M10.9 1.2 5.8 10h3.5l-.5 8.8 5.2-9H10.5l.4-8.6Z" fill="currentColor" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg aria-hidden="true" className="sidebar-icon-svg" viewBox="0 0 20 20">
      <path
        d="M3.5 3.5A1.5 1.5 0 0 1 5 2h9a2 2 0 0 1 2 2v11.5a.5.5 0 0 1-.8.4A3.2 3.2 0 0 0 13.3 15H5a1.5 1.5 0 0 1-1.5-1.5v-10Zm2 0v10h7.8c.5 0 1 .1 1.5.2V4a.5.5 0 0 0-.5-.5h-8.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg aria-hidden="true" className="sidebar-icon-svg" viewBox="0 0 20 20">
      <path
        d="M4 4.5A2.5 2.5 0 0 1 6.5 2h7A2.5 2.5 0 0 1 16 4.5v5A2.5 2.5 0 0 1 13.5 12H9.2l-3.7 3a.5.5 0 0 1-.8-.4V12A2.5 2.5 0 0 1 2 9.5v-5A2.5 2.5 0 0 1 4.5 2H6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg aria-hidden="true" className="sidebar-icon-svg" viewBox="0 0 20 20">
      <path
        d="M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 6a5 5 0 0 1 10 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AppSidebar({ recentRoadmaps, user, onLogout }) {
  return (
    <aside className="app-sidebar">
      <div className="sidebar-brand">
        <Link className="brand-lockup" to="/dashboard">
          <span className="brand-mark">AI</span>
          <div className="brand-copy">
            <strong>AI Tutor</strong>
            <span>Your personalized roadmap studio</span>
          </div>
        </Link>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section">
          <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} to="/dashboard">
            <span className="sidebar-icon">
              <SparkIcon />
            </span>
            <span>Create with AI</span>
          </NavLink>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-heading">
            <span className="sidebar-icon">
              <BookIcon />
            </span>
            <span>My Learning</span>
          </div>

          <div className="sidebar-submenu">
            {recentRoadmaps.length === 0 ? (
              <p className="sidebar-empty">Your generated roadmaps will show up here.</p>
            ) : (
              recentRoadmaps.map((roadmap) => (
                <NavLink
                  className={({ isActive }) => `sidebar-sublink ${isActive ? 'active' : ''}`}
                  key={roadmap.id}
                  to={`/roadmaps/${roadmap.id}`}
                >
                  <strong>{roadmap.title}</strong>
                  <span>{roadmap.steps.length} steps</span>
                </NavLink>
              ))
            )}
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-heading">
            <span className="sidebar-icon">
              <ChatIcon />
            </span>
            <span>Starter Prompts</span>
          </div>

          <div className="sidebar-submenu compact">
            {starterPrompts.map((item) => (
              <Link
                className="sidebar-chip-link"
                key={item.label}
                to={`/dashboard?prompt=${encodeURIComponent(item.prompt)}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="sidebar-account">
        <div className="sidebar-heading">
          <span className="sidebar-icon">
            <UserIcon />
          </span>
          <span>Account</span>
        </div>

        <div className="account-card">
          <strong>{user?.name}</strong>
          <span>{user?.email}</span>
          <span className="account-role">Role: {user?.role}</span>
          <button className="button-secondary" onClick={onLogout} type="button">
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}

export default AppSidebar;
