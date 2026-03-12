import React, { useState, useEffect } from "react";
import "../../css/nav.css";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle smooth scroll to section
  const handleNavClick = (e, sectionId) => {
    // If we're on the home page and clicking a section link
    if (location.pathname === '/' && sectionId) {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      closeMenu();
    } else {
      closeMenu();
    }
  };

  // Handle navigation from other pages to home sections
  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location]);

  // Check if nav item is active
  const isActiveNavItem = (path, section) => {
    if (path === '/' && location.pathname === '/') {
      return true;
    }
    if (
      path === '/businesses' &&
      (location.pathname === '/businesses' ||
        location.pathname === '/subsidiaries' ||
        location.pathname === '/platforms' ||
        location.pathname === '/projects' ||
        location.pathname === '/capabilities')
    ) {
      return true;
    }
    if (path === '/about' && location.pathname.startsWith('/about')) {
      return true;
    }
    if (section && location.pathname === '/' && location.hash === `#${section}`) {
      return true;
    }
    return false;
  };

  return (
    <nav className={isScrolled ? 'scrolled' : ''}>
      <div className="nav-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src="/img/logo.png" alt="GUE Group Logo" />
          <span>GUE Group</span>
        </Link>

        {/* Hamburger Menu Button */}
        <button
          className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links */}
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link
            to="/"
            className={`nav-item ${isActiveNavItem('/', 'hero') ? 'active' : ''}`}
            onClick={(e) => handleNavClick(e, 'hero')}
          >
            <span className="nav-text">Home</span>
          </Link>

          {/* About Dropdown */}
          <div
            className={`nav-dropdown-wrapper ${isAboutOpen ? 'open' : ''}`}
            onMouseEnter={() => setIsAboutOpen(true)}
            onMouseLeave={() => setIsAboutOpen(false)}
          >
            <Link
              to="/about"
              className={`nav-item has-dropdown ${isActiveNavItem('/about') ? 'active' : ''}`}
              onClick={closeMenu}
            >
              <span className="nav-text">About</span>
              <span
                className="dropdown-arrow-btn"
                aria-label="Toggle About submenu"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsAboutOpen(v => !v); }}
              >
                <svg className="dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
            <div className="dropdown-panel">
              <Link to="/about" className="dropdown-link" onClick={closeMenu}>
                <span className="dropdown-dot"></span>Who We Are
              </Link>
              <Link to="/about#mission" className="dropdown-link" onClick={closeMenu}>
                <span className="dropdown-dot"></span>Mission &amp; Vision
              </Link>
              <Link to="/about#leadership" className="dropdown-link" onClick={closeMenu}>
                <span className="dropdown-dot"></span>Leadership
              </Link>
            </div>
          </div>

          <Link
            to="/businesses"
            className={`nav-item ${isActiveNavItem('/businesses') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="nav-text">Businesses</span>
          </Link>

          <Link
            to="/sustainability"
            className={`nav-item ${(location.pathname === '/sustainability' || location.pathname === '/insights') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="nav-text">Sustainability</span>
          </Link>

          <Link
            to="/investor-relations"
            className={`nav-item ${location.pathname === '/investor-relations' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="nav-text">Investor Relations</span>
          </Link>

          <Link
            to="/careers"
            className={`nav-item ${location.pathname === '/careers' ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="nav-text">Careers</span>
          </Link>
        </div>

        {/* Contact Button */}
        <div className="nav-cta">
          <Link
            to="/contact"
            className="btn-contact"
            onClick={closeMenu}
          >
            Contact
          </Link>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      <div
        className={`menu-overlay ${isMenuOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </nav>
  );
};

export default Navbar;