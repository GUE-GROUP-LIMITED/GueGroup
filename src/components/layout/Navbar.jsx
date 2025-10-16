import React, { useState, useEffect } from "react";
import "../../css/nav.css";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = (props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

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

  return (
    <nav>
      <div className="nav-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src="/img/logomain.png" alt="GUE Group Logo" />
          <span className="font-semibold">THE GUE GROUP</span>
        </Link>

        {/* Hamburger Menu Button */}
        <button 
          className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links */}
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className="nav-item"
            onClick={(e) => handleNavClick(e, 'hero')}
          >
            <span className="nav-text">Home</span>
          </Link>
          
          {location.pathname === '/' ? (
            <a 
              href="#about" 
              className="nav-item"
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

          <Link 
            to="/services" 
            className="nav-item"
            onClick={closeMenu}
          >
            <span className="nav-text">Services</span>
          </Link>
          
          <Link 
            to="/for-funders"
            className="nav-item"
            onClick={closeMenu}
          >
            <span className="nav-text">For Funders</span>
          </Link>
          
          {location.pathname === '/' ? (
            <a 
              href="#contact" 
              className="nav-item"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              <span className="nav-text">Contact</span>
            </a>
          ) : (
            <Link 
              to="/#contact" 
              className="nav-item"
              onClick={closeMenu}
            >
              <span className="nav-text">Contact</span>
            </Link>
          )}
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="menu-overlay" 
          onClick={closeMenu}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;