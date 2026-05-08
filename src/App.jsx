import { useState } from 'react';
import Login from './components/Login';
import ProjectManager from './components/ProjectManager';
import { getProjects } from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadProjects = async (authToken) => {
    setError('');
    setLoading(true);

    try {
      const response = await getProjects(authToken);
      if (response?.projects) {
        setProjects(response.projects);
      } else {
        setError(response?.message || 'No se pudieron cargar los proyectos.');
      }
    } catch (err) {
      setError('No se pudo conectar con el servicio de proyectos.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = async (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    await loadProjects(authToken);
  };

  const handleLogout = () => {
    setUser(null);
    setToken('');
    setProjects([]);
    setError('');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="brand-subtitle">Innovatech Chile</p>
          <h1>Gestión de proyectos</h1>
          <p className="page-description">
            Frontend minimalista para un sistema con `auth-service` y `project-manager-service`.
          </p>
        </div>
      </header>

      <main className="app-main">
        {!user ? (
          <Login
            onSuccess={handleLoginSuccess}
            setLoading={setLoading}
            setError={setError}
          />
        ) : (
          <ProjectManager
            user={user}
            token={token}
            projects={projects}
            onLogout={handleLogout}
            onRefresh={() => loadProjects(token)}
          />
        )}
      </main>

      {loading && <div className="loading-indicator">Cargando...</div>}
      {error && <div className="error-banner">{error}</div>}
    </div>
  );
}

export default App;
