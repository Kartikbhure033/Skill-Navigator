import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { loadProfile, logout } from '../api.js';

export default function Navbar() {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const homeActive = pathname === '/' || pathname === '/index.html';

  useEffect(() => {
    const controller = new AbortController();
    loadProfile(controller.signal)
      .then(({ user }) => setProfile(user))
      .catch(error => {
        if (!controller.signal.aborted) console.error('Could not load profile:', error.message);
      });
    return () => controller.abort();
  }, []);

  async function handleLogout() {
    try {
      await logout();
      navigate('/loginin.html');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo"><span className="logo-text">Skill Navigator</span></div>
        <div className="nav-menu">
          <Link to="/index.html" className={homeActive ? 'nav-link active' : 'nav-link'} aria-current={homeActive ? 'page' : undefined}>Home</Link>
          <NavLink to="/roadmap.html" className="nav-link">Roadmap</NavLink>
        </div>
        <nav>
          <div id="user-info" style={{ display: profile ? 'flex' : 'none' }}>
            <i className="fa-solid fa-user" />
            <span id="username">{profile?.fullName || 'User'}</span>
            <button id="logoutBtn" onClick={handleLogout}>Logout</button>
          </div>
        </nav>
      </div>
    </nav>
  );
}
