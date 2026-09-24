import React from 'react';
import { Link } from 'react-router-dom';
import '../../css/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" className="footer-brand-mark" aria-label="GUE Group Home">
              <img src="/img/logo.png" alt="GUE Group" />
            </Link>
            <div className="footer-brand-name">GUE <em>Group</em> Limited</div>
            <div className="footer-brand-sub">INNOVATE · BUILD · TRANSFORM · NIGERIA</div>
            <p className="footer-brand-desc">A multi-sector Nigerian holding company with nine active subsidiaries across technology, financial inclusion, real estate, agriculture, manufacturing, education, and mobility.</p>
            <div className="footer-legal">
              RC 7501599 · Tax ID: 2520774824861<br />
              Incorporated May 2024 · Nigeria<br />
              Registered under CAMA 2020
            </div>
          </div>

          <div className="footer-col">
            <h4>Technology</h4>
            <ul>
              <li><a href="https://www.guecyber.ng" target="_blank" rel="noopener noreferrer">Gue Cyber Nigeria</a></li>
              <li><a href="https://www.guecyber.com" target="_blank" rel="noopener noreferrer">Gue Cyber Belgium</a></li>
              <li><a href="https://www.gueengineering.com" target="_blank" rel="noopener noreferrer">GUE Engineering</a></li>
              <li><a href="https://insights.guecyber.com" target="_blank" rel="noopener noreferrer">GueInsight</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Industry</h4>
            <ul>
              <li><a href="https://www.guerealty.com" target="_blank" rel="noopener noreferrer">GUE Realty</a></li>
              <li><a href="https://www.guesmartfarming.com" target="_blank" rel="noopener noreferrer">GUE Smart Farming</a></li>
              <li><a href="https://www.gueindustries.com" target="_blank" rel="noopener noreferrer">GUE Industrial Parks</a></li>
              <li><a href="https://www.guemobility.com" target="_blank" rel="noopener noreferrer">GUE Mobility</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Group</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/about#leadership">Leadership</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><a href="https://www.guevte.com" target="_blank" rel="noopener noreferrer">GUE Educational</a></li>
              <li><a href="https://guemoni.com" target="_blank" rel="noopener noreferrer">GUEMONI Limited</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/sectors">Sectors</Link></li>
              <li><Link to="/platforms">Platforms</Link></li>
              <li><Link to="/capabilities">Capabilities</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/insights">Insights</Link></li>
            </ul>
          </div>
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
