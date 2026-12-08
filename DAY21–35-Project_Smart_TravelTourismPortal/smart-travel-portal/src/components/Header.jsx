
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "../styles/Header.css";

function Header({ favoriteCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo" onClick={closeMenu}>
          ✈ TravelVista
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <nav
        id="main-navigation"
        className={`navbar ${menuOpen ? "navbar-open" : ""}`}
      >
        <NavLink to="/" end onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/destinations" onClick={closeMenu}>
          Destinations
        </NavLink>

        <NavLink to="/packages" onClick={closeMenu}>
          Packages
        </NavLink>

        <NavLink to="/favorites" onClick={closeMenu}>
          ♡ Favorites ({favoriteCount})
        </NavLink>

        <NavLink to="/inquiries" onClick={closeMenu}>
          📋 Inquiries
        </NavLink>

        <NavLink to="/about" onClick={closeMenu}>
          About Us
        </NavLink>

        <NavLink
          to="/contact"
          className="contact-nav"
          onClick={closeMenu}
        >
          Plan Your Trip
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
