import "./Navbar.css";

const Navbar = ({ onMenuClick }) => {
  return (
    <header className="navbar">
      <button
        className="hamburger-menu"
        onClick={onMenuClick}
        aria-label="Toggle menu"
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      <div className="navbar-content">
        <h2 className="navbar-title">Q-NSS Admin</h2>
      </div>
    </header>
  );
};

export default Navbar;
