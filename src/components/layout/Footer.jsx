import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../css/footer.css';

const Footer = () => {
  const location = useLocation();

  // Handle smooth scroll to section on home page
  const handleSectionClick = (e, sectionId) => {
    if (location.pathname === '/' && sectionId) {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">

          {/* Company Info Section */}
          <div className="footer-section company-info">
            <Link to="/" className="footer-logo">
              <img src="/img/logo.png" alt="GUE Group Logo" />
              <span className="logo-text">THE GUE GROUP</span>
            </Link>
            <p className="company-description">
              A diversified holdings company driving innovation across cybersecurity,
              engineering, and sustainable infrastructure development.
            </p>
            <div className="company-stats">
              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Subsidiaries</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projects</span>
              </div>
                  <div className="stat-item">
                    <span className="stat-number">2025</span>
                    <span className="stat-label">Group Founded</span>
                  </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link
                  to="/"
                  className="footer-link"
                >
                  Home
                </Link>
              </li>
              <li>
                {location.pathname === '/' ? (
                  <a
                    href="#about"
                    className="footer-link"
                    onClick={(e) => handleSectionClick(e, 'about')}
                  >
                    About Us
                  </a>
                ) : (
                  <Link to="/#about" className="footer-link">
                    About Us
                  </Link>
                )}
              </li>
              <li>
                <Link to="/subsidiaries" className="footer-link">
                  Subsidiaries
                </Link>
              </li>
              <li>
                {location.pathname === '/' ? (
                  <a
                    href="#contact"
                    className="footer-link"
                    onClick={(e) => handleSectionClick(e, 'contact')}
                  >
                    Contact
                  </a>
                ) : (
                  <Link to="/#contact" className="footer-link">
                    Contact
                  </Link>
                )}
              </li>
            </ul>
          </div>

          {/* Subsidiaries */}
          <div className="footer-section">
            <h4 className="footer-title">Our Subsidiaries</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="https://guecyber.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link external"
                >
                  GUE Cyber
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </li>
              <li>
                <a
                  href="https://eng.gueplc.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link external"
                >
                  GUE Engineering
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </li>
              <li>
                <a
                  href="https://realty.gueplc.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link external"
                >
                  GUE Realty
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4 className="footer-title">Get In Touch</h4>
            <div className="contact-info">
              <div className="contact-item">
                <i className="bi bi-envelope-fill"></i>
                <a href="mailto:info@gueplc.com">info@gueplc.com</a>
              </div>
              <div className="contact-item">
                <i className="bi bi-telephone-fill"></i>
                <a href="tel:+2347046952003">+234 704 695 2003</a>
              </div>
              <div className="contact-item">
                <i className="bi bi-geo-alt-fill"></i>
                <span>HVCH+482, Wannune 981107, Benue, Nigeria<br/>6FVCHVCH+7J</span>
              </div>
              <small className="stat-caption">Subsidiaries established earlier</small>
            </div>

            {/* Social Media Links */}
            <div className="social-links">
              <a
                href="https://linkedin.com/company/gue-group"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-link"
              >
                <i className="bi bi-linkedin"></i>
              </a>
              <a
                href="https://twitter.com/gueplc"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="social-link"
              >
                <i className="bi bi-twitter"></i>
              </a>
              <a
                href="https://facebook.com/gueplc"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="social-link"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="https://instagram.com/gueplc"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="social-link"
              >
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-legal">
            <p>&copy; 2025 GUE Group PLC. All rights reserved.</p>
            <div className="legal-links">
              <Link to="/privacy-policy" className="legal-link">Privacy Policy</Link>
              <span className="separator">|</span>
              <Link to="/terms-of-service" className="legal-link">Terms of Service</Link>
              <span className="separator">|</span>
              <Link to="/cookie-policy" className="legal-link">Cookie Policy</Link>
            </div>
          </div>
          <div className="footer-credits">
            <p>Designed & Developed with ❤️ by GUE Cyber</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;