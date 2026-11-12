import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import FooterWave from './FooterWave';
import '../../css/footer.css';

const PhoneIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>);
const MailIcon  = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>);
const MapIcon   = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>);

const LI = () => (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>);
const TW = () => (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>);
const FB = () => (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>);
const IG = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>);

const Footer = () => {
  const location = useLocation();

  return (
    <footer className="footer">
      {/* Professional animated SVG wave divider — auto-injected on every page */}
      <FooterWave />
      <div className="container">
        {/* Brand bar */}
        <div className="footer__brand-bar">
          <div className="footer__logo-block">
            <Link to="/" className="footer__logo">
              <img src="/img/logo.png" alt="Gue Group Limited" />
              <span>Gue Group Limited</span>
            </Link>
            <p className="footer__tagline">
              A Nigerian holding company with eight subsidiaries across technology, engineering,
              real estate, mobility, manufacturing, education, smart agriculture, and financial
              inclusion.
            </p>
            <span className="footer__accent-badge">Holding Company · RC 7501599 · Est. 2024</span>
            <p style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', fontFamily: 'monospace', marginTop: '10px', lineHeight: 1.7 }}>
              Tax ID: 2520774824861 · Incorporated May 2024<br />
              Registered under CAMA 2020 · Nigeria
            </p>
          </div>

          </div>

        {/* Link columns */}
        <div className="footer__grid">
          {/* Head Office */}
          <div className="footer__col">
            <h5>Head Office</h5>
            <div className="footer__address-item">
              <MapIcon />
              <span>HVCH+482, Wannune 981107, Benue, Nigeria</span>
            </div>
            <div className="footer__address-item">
              <PhoneIcon />
              <a href="tel:+2349041157068">0904 115 7068</a>
            </div>
            <div className="footer__address-item">
              <MailIcon />
              <a href="mailto:info@guegroup.com">info@guegroup.com</a>
            </div>
          </div>

          {/* Company */}
          <div className="footer__col">
            <h5>Company</h5>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/sustainability">Sustainability</Link>
            <Link to="/investor-relations">Investor Relations</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* Subsidiaries */}
          <div className="footer__col">
            <h5>Technology</h5>
            <a href="https://cyber.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Cyber Limited</a>
            <a href="https://eng.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Engineering Limited</a>
            <h5>Industry</h5>
            <a href="https://ind.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Industrial Parks Ltd</a>
            <h5>Real Estate</h5>
            <a href="https://realty.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Realty Ltd</a>
            <h5>Mobility</h5>
            <a href="https://mobility.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Mobility Limited</a>
            <h5>Education</h5>
            <a href="https://edu.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Educational Limited</a>
            <h5>Financial Inclusion</h5>
            <a href="https://moni.guegroup.com" target="_blank" rel="noopener noreferrer">GUEMONI Limited</a>
            <h5>Agriculture</h5>
            <a href="https://farm.guegroup.com" target="_blank" rel="noopener noreferrer">GUE Smart Farming Ltd</a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <div className="footer__legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>·</span>
            <Link to="/terms-of-service">Terms of Use</Link>
            <span>·</span>
            <Link to="/cookie-policy">Cookies</Link>
          </div>

          <p className="footer__copyright">©{new Date().getFullYear()} Gue Group Limited (RC 7501599) · All rights reserved · Nigeria</p>

          <div className="footer__social">
            <a href="https://www.linkedin.com/company/gue-group" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LI /></a>
            <a href="https://twitter.com/gueplc" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><TW /></a>
            <a href="https://www.facebook.com/share/1BAP4613Dn/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FB /></a>
            <a href="https://instagram.com/gueplc" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><IG /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
