import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

export function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <div className="navbar-brand">TaskFlow</div>
      <div className="navbar-links">
        <NavLink to="/dashboard" className="navbar-link">Dashboard</NavLink>
        <NavLink to="/tasks" className="navbar-link">Tasks</NavLink>
      </div>
      <div className="navbar-user">
        <button
          className="btn btn-secondary theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
        <span className="navbar-username">{user?.name}</span>
        <button className="btn btn-secondary" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}