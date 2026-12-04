import "./Navbar.css";
import { useState, useCallback, useEffect } from "react";

import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar({
  title = "TextUtils",
  aboutText = "About",
  mode = "light",
  toggleMode,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const dark = mode === "dark";

  const handleMenuToggle = useCallback(() => {
    setMenuOpen((previous) => !previous);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenu]);

  return (
    <nav
      className={`main-navbar ${dark ? "navbar-dark" : "navbar-light"}`}
      aria-label="Main navigation"
    >
      <div className="navbar-container">
        <a
          className="navbar-brand-custom"
          href="/"
          aria-label={`${title} home`}
          onClick={closeMenu}
        >
          <span className="brand-logo">ST</span>

          <span className="brand-name">
            {title}
            <small>Smart Text Workspace</small>
          </span>
        </a>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={handleMenuToggle}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="navbar-content"
        >
          {menuOpen ? (
            <FaTimes aria-hidden="true" />
          ) : (
            <FaBars aria-hidden="true" />
          )}
        </button>

        <div
          id="navbar-content"
          className={`navbar-content ${menuOpen ? "menu-open" : ""}`}
        >
          <div className="navbar-links">
            <a href="/" className="navbar-link active" onClick={closeMenu}>
              Home
            </a>

            <a href="#about" className="navbar-link" onClick={closeMenu}>
              {aboutText}
            </a>
          </div>

          <div className="theme-control">
            <span className="theme-label" id="theme-label">
              {dark ? (
                <FaMoon aria-hidden="true" />
              ) : (
                <FaSun aria-hidden="true" />
              )}

              {dark ? "Dark Mode" : "Light Mode"}
            </span>

            <label className="theme-switch">
              <input
                type="checkbox"
                checked={dark}
                onChange={toggleMode}
                aria-labelledby="theme-label"
              />

              <span className="theme-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </nav>
  );
}
