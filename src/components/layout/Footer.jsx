import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../css/footer.css';

const Footer = () => {
  const location = useLocation();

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

        {/* Footer Top - CTA Banner */}
        <div className="footer-cta">
          <div className="cta-text">
            <h3>Ready to transform your business?</h3>
            <p>Connect with GUE Group and discover how our subsidiaries can help you succeed.</p>
          </div>
          {location.pathname === '/' ? (
            <a href="#contact" className="footer-cta-btn" onClick={(e) => handleSectionClick(e, 'contact')}>
              Get Started
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ) : (
            <Link to="/#contact" className="footer-cta-btn">
              Get Started
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          )}
        </div>

        {/* Footer Main */}
        <div className="footer-main">

          {/* Company Info */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/img/logo.png" alt="GUE Group Logo" />
              <span className="logo-text">GUE Group</span>
            </Link>
            <p className="company-tagline">
              A diversified holdings company driving innovation across cybersecurity,
              engineering, and sustainable infrastructure development.
            </p>
            <div className="footer-stats">
              <div className="footer-stat">
                <span className="stat-num">3</span>
                <span className="stat-txt">Subsidiaries</span>
              </div>
              <div className="footer-stat">
                <span className="stat-num">50+</span>
                <span className="stat-txt">Projects</span>
              </div>
              <div className="footer-stat">
                <span className="stat-num">2025</span>
                <span className="stat-txt">Group Est.</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="column-title">Quick Links</h4>
            <nav className="footer-nav">
              <Link to="/" className="footer-link">Home</Link>
              {location.pathname === '/' ? (
                <a href="#about" className="footer-link" onClick={(e) => handleSectionClick(e, 'about')}>
                  About Us
                </a>
              ) : (
                <Link to="/#about" className="footer-link">About Us</Link>
              )}
              <Link to="/subsidiaries" className="footer-link">Subsidiaries</Link>
              {location.pathname === '/' ? (
                <a href="#contact" className="footer-link" onClick={(e) => handleSectionClick(e, 'contact')}>
                  Contact
                </a>
              ) : (
                <Link to="/#contact" className="footer-link">Contact</Link>
              )}
            </nav>
          </div>

          {/* Subsidiaries */}
          <div className="footer-column">
            <h4 className="column-title">Our Subsidiaries</h4>
            <nav className="footer-nav">
              <a href="https://guecyber.com" target="_blank" rel="noopener noreferrer" className="footer-link external">
                GUE Cyber
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="https://eng.gueplc.com" target="_blank" rel="noopener noreferrer" className="footer-link external">
                GUE Engineering
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="https://realty.gueplc.com" target="_blank" rel="noopener noreferrer" className="footer-link external">
                GUE Realty
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4 className="column-title">Contact Us</h4>
            <div className="footer-contact">
              <div className="contact-row">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" />
                </svg>
                <a href="mailto:info@gueplc.com">info@gueplc.com</a>
              </div>
              <div className="contact-row">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92V19.92C22 20.48 21.56 20.96 21 21C7 21.5 2.5 7 3 3C3.04 2.44 3.52 2 4.08 2H7.08C7.56 2 7.98 2.34 8.07 2.82L9.1 7.82C9.18 8.24 9.04 8.67 8.72 8.97L7.23 10.46C8.69 13.24 10.76 15.31 13.54 16.77L15.03 15.28C15.33 14.96 15.76 14.82 16.18 14.9L21.18 15.93C21.66 16.02 22 16.44 22 16.92Z" stroke="currentColor" strokeWidth="2" />
                </svg>
                <a href="tel:+2347046952003">+234 704 695 2003</a>
              </div>
              <div className="contact-row">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                </svg>
                <span>Wannune, Benue, Nigeria</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="social-links">
              <a href="https://linkedin.com/company/gue-group" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="https://twitter.com/gueplc" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a href="https://facebook.com/gueplc" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="https://instagram.com/gueplc" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="copyright">© 2025 GUE Group PLC. All rights reserved.</p>
          <div className="legal-links">
            <Link to="/privacy-policy" className="legal-link">Privacy Policy</Link>
            <Link to="/terms-of-service" className="legal-link">Terms of Service</Link>
            <Link to="/cookie-policy" className="legal-link">Cookie Policy</Link>
          </div>
          <p className="credits">Designed & Developed with ❤️ by GUE Cyber</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;