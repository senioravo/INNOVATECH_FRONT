import { useState } from 'react';
import Login from './components/Login';
import ProjectManager from './components/ProjectManager';

function App() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="brand-subtitle">Innovatech Chile</p>
          <h1>Gestión de proyectos</h1>
        </div>
      </header>

      <main className="app-main">
        {!user ? (
          <Login
            onSuccess={(userData, projectList) => {
              setUser(userData);
              setProjects(projectList);
              setError('');
            }}
            setLoading={setLoading}
            setError={setError}
          />
        ) : (
          <ProjectManager
            user={user}
            projects={projects}
            onLogout={() => {
              setUser(null);
              setProjects([]);
            }}
          />
        )}
      </main>

      {loading && <div className="loading-indicator">Cargando...</div>}
      {error && <div className="error-banner">{error}</div>}
    </div>
  );
}

export default App;
