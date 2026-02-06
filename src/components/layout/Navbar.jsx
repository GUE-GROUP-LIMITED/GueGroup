import React, { useState, useEffect } from "react";
import "../../css/nav.css";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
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
    if (path === '/subsidiaries' && location.pathname === '/subsidiaries') {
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

          <Link
            to="/subsidiaries"
            className={`nav-item has-dropdown ${isActiveNavItem('/subsidiaries') ? 'active' : ''}`}
            onClick={closeMenu}
          >
            <span className="nav-text">Services</span>
            <svg className="dropdown-arrow" width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <Link
            to="/subsidiaries"
            className="nav-item has-dropdown"
            onClick={closeMenu}
          >
            <span className="nav-text">Categories</span>
            <svg className="dropdown-arrow" width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          {location.pathname === '/' ? (
            <a
              href="#about"
              className={`nav-item ${isActiveNavItem('/', 'about') ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, 'about')}
            >
              <span className="nav-text">About Us</span>
            </a>
          ) : (
            <Link
              to="/#about"
              className="nav-item"
              onClick={closeMenu}
            >
              <span className="nav-text">About Us</span>
            </Link>
          )}
        </div>

        {/* Contact Button */}
        <div className="nav-cta">
          {location.pathname === '/' ? (
            <a
              href="#contact"
              className="btn-contact"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              Contact Us
            </a>
          ) : (
            <Link
              to="/#contact"
              className="btn-contact"
              onClick={closeMenu}
            >
              Contact Us
            </Link>
          )}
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