import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import '../../css/editorial-pages.css';

const Footer = () => (
  <footer className="gg-footer">
    <div className="gg-shell">
      <div className="gg-footer__top">
        <span className="gg-section-label">Start a conversation</span>
        <Link to="/contact" className="gg-footer__headline"><span>Let's make<br /><em>progress together.</em></span><ArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className="gg-footer__middle">
        <div className="gg-footer__identity">
          <Link to="/" className="gg-footer__brand">GUE<span>GROUP</span></Link>
          <p>One group. Many solutions.<br />Endless possibilities.</p>
          <a href="mailto:info@guegroup.com">info@guegroup.com</a>
        </div>
        <nav aria-label="Explore" className="gg-footer__nav">
          <span>Explore</span>
          <Link to="/about">About the group</Link>
          <Link to="/businesses">Our businesses</Link>
          <Link to="/sectors">Sectors</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/sustainability">Sustainability</Link>
        </nav>
        <nav aria-label="Connect" className="gg-footer__nav">
          <span>Connect</span>
          <Link to="/investor-relations">Investor relations</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
          <a href="tel:+2349041157068">+234 904 115 7068</a>
        </nav>
        <div className="gg-footer__address"><span>Find us</span><p>Suite 19, Paper House & Office Suites<br />No. 14 Balewa Crescent, High Level<br />Makurdi, Benue State, Nigeria</p></div>
      </div>
      <div className="gg-footer__bottom">
        <span>© {new Date().getFullYear()} Gue Group Limited · RC 7501599</span>
        <div><Link to="/privacy-policy">Privacy</Link><Link to="/terms-of-service">Terms</Link><Link to="/cookie-policy">Cookies</Link></div>
        <span>Nigeria · Built for what's next</span>
      </div>
    </div>
  </footer>
);

export default Footer;
