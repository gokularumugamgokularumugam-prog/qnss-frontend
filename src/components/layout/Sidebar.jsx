import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h1 className="sidebar-logo">QNSS</h1>
          <p className="sidebar-subtitle">Admin Portal</p>

          {/* Close button for mobile */}
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" end className="sidebar-link" onClick={onClose}>
            <span className="sidebar-icon">📊</span>
            <span className="sidebar-text">Dashboard</span>
          </NavLink>

          <NavLink to="/employees" className="sidebar-link" onClick={onClose}>
            <span className="sidebar-icon">👥</span>
            <span className="sidebar-text">Employees</span>
          </NavLink>

          <NavLink to="/companies" className="sidebar-link" onClick={onClose}>
            <span className="sidebar-icon">🏢</span>
            <span className="sidebar-text">Companies</span>
          </NavLink>

          <NavLink to="/jobs/active" className="sidebar-link" onClick={onClose}>
            <span className="sidebar-icon">⚡</span>
            <span className="sidebar-text">Active Jobs</span>
          </NavLink>

          <NavLink to="/jobs/completed" className="sidebar-link" onClick={onClose}>
            <span className="sidebar-icon">✅</span>
            <span className="sidebar-text">Completed Jobs</span>
          </NavLink>

          <NavLink to="/params" className="sidebar-link" onClick={onClose}>
            <span className="sidebar-icon">⚙️</span>
            <span className="sidebar-text">Parameters</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
