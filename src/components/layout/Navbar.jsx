import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../css/nav.css';

/* ── Ripple helper ─────────────────────────────── */
const addRipple = (e) => {
  const btn = e.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(btn.clientWidth, btn.clientHeight);
  const radius = diameter / 2;
  const rect = btn.getBoundingClientRect();
  circle.style.cssText = `
    width:${diameter}px;height:${diameter}px;
    left:${e.clientX - rect.left - radius}px;
    top:${e.clientY - rect.top - radius}px;
  `;
  circle.classList.add('ripple');
  btn.querySelector('.ripple')?.remove();
  btn.appendChild(circle);
};

/* ── SVG Icons ────────────────────────────────── */
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const MapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const ChevronDown = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
  </svg>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen]       = useState(false);
  const [scrolled, setScrolled]       = useState(false);
  const [topbarHidden, setTopbarHidden] = useState(false);
  const [aboutOpen, setAboutOpen]     = useState(false);
  const lastScroll                    = useRef(0);
  const location                      = useLocation();

  /* scroll behaviour */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      setTopbarHidden(y > 60 && y > lastScroll.current);
      lastScroll.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* close mobile menu on route change */
  useEffect(() => {
    setMenuOpen(false);
    setAboutOpen(false);
  }, [location]);

  /* lock body scroll when mobile menu open — also fixes iOS rubber-band */
  useEffect(() => {
    if (menuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    } else {
      const scrollY = parseInt(document.body.style.top || '0') * -1;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, scrollY);
    }
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, [menuOpen]);

  /* hash scroll */
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [location]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* ── Top announcement bar ─────────────────── */}
      <div className={`topbar${topbarHidden ? ' hidden' : ''}`}>
        <div className="topbar__inner">
          <div className="topbar__info">
            <a href="tel:+2349041157068" className="topbar__item">
              <PhoneIcon />
              <span>0904 115 7068</span>
            </a>
            <a href="mailto:info@guegroup.com" className="topbar__item">
              <MailIcon />
              <span>info@guegroup.com</span>
            </a>
            <span className="topbar__item">
              <MapIcon />
              <span>HVCH+482, Wannune, Benue, Nigeria</span>
            </span>
          </div>
          <div className="topbar__social">
            <a href="https://linkedin.com/company/gue-group" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="https://twitter.com/gueplc" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <TwitterIcon />
            </a>
          </div>
        </div>
      </div>

      {/* ── Main nav ─────────────────────────────── */}
      <nav className={`main-nav${scrolled ? ' scrolled' : ''}${topbarHidden ? ' topbar-hidden' : ''}`}>
        <div className="nav__inner">
          {/* Brand */}
          <Link to="/" className="nav__brand" onClick={() => setMenuOpen(false)}>
            <img src="/img/logo.png" alt="Gue Group" className="nav__logo" />
            <span>Gue Group</span>
          </Link>

          {/* Links — desktop + mobile drawer */}
          {/* drawerTop: driven by the same state that controls the nav's own
              position — the only reliable way to keep the drawer flush below
              the navbar on all scroll states without CSS timing races. */}
          <div
            className={`nav__links${menuOpen ? ' mobile-open' : ''}`}
            style={menuOpen ? {
              top: topbarHidden ? 'var(--nav-h)' : 'var(--total-nav)'
            } : undefined}
          >
            <Link to="/" className={`nav__link${isActive('/') && location.pathname === '/' ? ' active' : ''}`}>Home</Link>

            {/* About dropdown */}
            <div className={`nav__dropdown${aboutOpen ? ' open' : ''}`}
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}>
              <button
                className="nav__dropdown-btn"
                onClick={() => setAboutOpen((v) => !v)}
                aria-expanded={aboutOpen}
              >
                About
                <ChevronDown />
              </button>
              <div className="nav__panel">
                <Link to="/about" onClick={() => { setAboutOpen(false); setMenuOpen(false); }}>Who We Are</Link>
                <Link to="/about#mission" onClick={() => { setAboutOpen(false); setMenuOpen(false); }}>Mission &amp; Vision</Link>
                <Link to="/about#leadership" onClick={() => { setAboutOpen(false); setMenuOpen(false); }}>Leadership</Link>
              </div>
            </div>

            <Link to="/sectors"          className={`nav__link${isActive('/sectors') ? ' active' : ''}`}>Sectors</Link>
            <Link to="/sustainability"   className={`nav__link${isActive('/sustainability') ? ' active' : ''}`}>Sustainability</Link>
            <Link to="/investor-relations" className={`nav__link${isActive('/investor-relations') ? ' active' : ''}`}>Investors</Link>
            <Link to="/careers"          className={`nav__link${isActive('/careers') ? ' active' : ''}`}>Careers</Link>

            {/* Mobile-only CTA */}
            <div className="nav__mobile-cta" style={{ display: 'none' }}>
              <Link to="/contact" className="nav__cta-btn btn" onClick={addRipple}>
                <span className="accent-dot" />
                Contact Us
              </Link>
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="nav__cta">
            <Link to="/contact" className="nav__cta-btn" onClick={addRipple}>
              <span className="accent-dot" />
              Contact Us
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className={`nav__hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;