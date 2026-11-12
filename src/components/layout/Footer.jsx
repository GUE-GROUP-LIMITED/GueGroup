import React from 'react';
import { Link } from 'react-router-dom';
import '../../css/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <section className="footer-brand" aria-label="Gue Group">
            <Link to="/" className="footer-brand-lockup" aria-label="GUE Group Home">
              <span className="footer-brand-mark">
                <img src="/img/logo.png" alt="" />
              </span>
              <span className="footer-brand-name">GUE <em>Group</em> Limited</span>
            </Link>
            <p className="footer-brand-sub">INNOVATE · BUILD · TRANSFORM · NIGERIA</p>
            <p className="footer-brand-desc">
              A Nigerian multi-sector group building businesses across technology, industry,
              real estate, mobility, education, financial inclusion, and agriculture.
            </p>
            <p className="footer-brand-legal">
              RC 7501599 · Tax ID: 2520774824861 · Incorporated May 2024
            </p>
            <Link to="/contact" className="footer-cta">Contact Gue Group <span aria-hidden="true">→</span></Link>
          </section>

          <nav className="footer-col" aria-label="Company">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/about#leadership">Leadership</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Technology and industry">
            <div className="footer-link-group">
              <h4>Technology</h4>
              <ul>
                <li><a href="https://cyber.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Cyber</a></li>
                <li><a href="https://eng.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Engineering</a></li>
              </ul>
            </div>
            <div className="footer-link-group">
              <h4>Industry</h4>
              <ul>
                <li><a href="https://ind.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Industrial Parks</a></li>
              </ul>
            </div>
          </nav>

          <nav className="footer-col" aria-label="Real estate and mobility">
            <div className="footer-link-group">
              <h4>Real Estate</h4>
              <ul>
                <li><a href="https://realty.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Realty</a></li>
              </ul>
            </div>
            <div className="footer-link-group">
              <h4>Mobility</h4>
              <ul>
                <li><a href="https://mobility.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Mobility</a></li>
              </ul>
            </div>
          </nav>

          <nav className="footer-col" aria-label="Education, finance, and agriculture">
            <div className="footer-link-group">
              <h4>Education</h4>
              <ul>
                <li><a href="https://edu.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Educational</a></li>
              </ul>
            </div>
            <div className="footer-link-group">
              <h4>Financial Inclusion</h4>
              <ul>
                <li><a href="https://moni.guegroup.com" target="_blank" rel="noopener noreferrer">GUEMONI Limited</a></li>
              </ul>
            </div>
            <div className="footer-link-group">
              <h4>Agriculture</h4>
              <ul>
                <li><a href="https://farm.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Smart Farming</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom__meta">
            <span className="footer-copy">© {new Date().getFullYear()} Gue Group Limited (RC 7501599) · All rights reserved · Nigeria</span>
            <span className="footer-copy footer-copy--motto">ONE GROUP · MANY SOLUTIONS · ENDLESS POSSIBILITIES</span>
          </div>
          <div className="footer-legal-links" aria-label="Legal links">
            <Link to="/privacy-policy">Privacy</Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms-of-service">Terms</Link>
            <span aria-hidden="true">·</span>
            <Link to="/cookie-policy">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
