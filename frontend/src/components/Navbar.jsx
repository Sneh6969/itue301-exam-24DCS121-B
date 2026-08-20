import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="navbar-logo">+</span>
          <span>MedCare Plus</span>
        </div>
        <nav className="navbar-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/doctors"
            className={({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "")}
          >
            Doctors
          </NavLink>
          <NavLink
            to="/booking"
            className={({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "")}
          >
            Book Appointment
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
