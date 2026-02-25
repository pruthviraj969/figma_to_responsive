
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon">LC</span>
        <span className="logo-text">LEADCRM.IO</span>
      </div>

      <ul className="nav-links">
        <li>Product ▾</li>
        <li>Pricing</li>
        <li>Resources ▾</li>
        <li>Company ▾</li>
      </ul>

      <div className="nav-actions">
        <button className="btn primary">Get Your Free Account</button>
        <button className="btn outline">Login</button>
      </div>
    </nav>
  );
};

export default Navbar;