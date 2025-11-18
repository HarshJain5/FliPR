import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; // apka logo yaha rakhna

const Header = () => {
  return (
    <header className="bg-light shadow-sm">
      <nav className="navbar navbar-expand-lg navbar-light container">
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="Logo" height="50" />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/services">Services</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/about-project">About Project</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/testimonials">Testimonials</Link>
            </li>
            <li className="nav-item ms-3">
              <Link className="btn btn-primary" to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
