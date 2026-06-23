import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">
          <div className="navbar-logo-icon">🫁</div>
          <span className="navbar-logo-text gradient-text">AirwayAI</span>
        </NavLink>

        <div className="navbar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/analysis"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Analysis
          </NavLink>
          <NavLink
            to="/results"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Results
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            About
          </NavLink>
          <NavLink to="/analysis" className="nav-cta" style={{ marginLeft: 8 }}>
            Start Screening →
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
