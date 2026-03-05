import React, { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import "./Navbar.css";

const Navbar = () => {
  const [isMobileMenu, setIsMobileMenu] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Movies", path: "/movies" },
    { name: "Trending", path: "/trending" },
    { name: "Watchlist", path: "/watchlist" },
    { name: "Pricing", path: "/pricing" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className={`navbar ${theme}`}>
      <div className="navbar-container">
        
        <Link to="/" className="logo">
          MovieApp
        </Link>

        {/* Navigation Links */}
        <ul className={`nav-links ${isMobileMenu ? "mobile-open" : ""}`}>
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={location.pathname === link.path ? "active" : ""}
                onClick={() => setIsMobileMenu(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Theme Toggle */}
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {/* Mobile Menu Icon */}
        <div
          className="mobile-menu-icon"
          onClick={() => setIsMobileMenu(!isMobileMenu)}
        >
          {isMobileMenu ? "✖" : "☰"}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;