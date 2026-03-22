import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          🚀 JEE<span>Predictor</span>
        </NavLink>

        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
        >
          {open ? 'X' : '☰'}
        </button>

        <div className={`navbar-links ${open ? 'open' : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={() => setOpen(false)}
          >
            Colleges
          </NavLink>

          <NavLink
            to="/predict"
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={() => setOpen(false)}
          >
            Rank Predictor
          </NavLink>

          <NavLink
            to="/compare"
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={() => setOpen(false)}
          >
            Compare
          </NavLink>
        </div>

        <div className="navbar-actions">
          <button
            className={`theme-toggle ${dark ? 'dark' : ''}`}
            onClick={toggle}
            aria-label="Toggle dark mode"
          >
            <div className="knob" />
          </button>
        </div>
      </div>
    </nav>
  );
}