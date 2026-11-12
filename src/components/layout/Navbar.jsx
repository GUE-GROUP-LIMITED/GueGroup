import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import companies from '../../data/companies';
import '../../css/nav.css';

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [subsidiariesOpen, setSubsidiariesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSubsidiariesOpen(false);
  }, [location.pathname, location.hash]);

  const navLinks = useMemo(
    () => [
      { label: 'About', to: '/about' },
      { label: 'Subsidiaries', to: { pathname: '/', hash: '#subsidiaries' } },
      { label: 'Projects', to: '/projects' },
      { label: 'Sustainability', to: '/sustainability' },
      { label: 'Investors', to: '/investor-relations' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact', to: '/contact' },
    ],
    []
  );

  const isActive = (to) => {
    const path = typeof to === 'string' ? to.split('#')[0] : to.pathname;
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
      <nav className={`main-nav ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
        <Link to="/" className="nav-brand" aria-label="GUE Group Home">
          <div className="nav-logo">
            <img src="/img/logo.png" alt="GUE Group" />
          </div>
          <div>
            <div className="nav-name">GUE <em>Group</em></div>
            <div className="nav-sub">INNOVATE · BUILD · TRANSFORM</div>
          </div>
        </Link>

        <ul id="primary-navigation" className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link>
          </li>
          <li
            className={`nav-mega ${subsidiariesOpen ? 'open' : ''}`}
            onMouseLeave={() => setSubsidiariesOpen(false)}
          >
            <button
              className={`nav-mega__trigger ${location.pathname === '/' && location.hash === '#subsidiaries' ? 'active' : ''}`}
              type="button"
              aria-expanded={subsidiariesOpen}
              aria-controls="subsidiaries-menu"
              onClick={() => setSubsidiariesOpen((open) => !open)}
            >
              Subsidiaries <ChevronDown size={15} aria-hidden="true" />
            </button>
            <div
              id="subsidiaries-menu"
              className="nav-mega__panel"
            >
              <div className="nav-mega__heading">
                <div>
                  <span className="nav-mega__eyebrow">GUE GROUP PORTFOLIO</span>
                  <h2>Our operating companies</h2>
                </div>
                <span className="nav-mega__count">8 companies · 8 sectors</span>
              </div>
              <div className="nav-mega__grid">
                {companies.map((company) => (
                  <a
                    className="nav-mega__item"
                    href={company.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={company.slug}
                  >
                    <span className="nav-mega__item-icon" aria-hidden="true">
                      {company.name.slice(0, 1)}
                    </span>
                    <span className="nav-mega__item-copy">
                      <strong>{company.name}</strong>
                      <span>{company.category} · {company.tagline}</span>
                    </span>
                    <ArrowRight className="nav-mega__arrow" size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
              <div className="nav-mega__footer">
                <span>Explore the businesses and sectors that make up Gue Group.</span>
                <Link to={{ pathname: '/', hash: '#subsidiaries' }}>
                  View group overview <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </li>
          {navLinks.slice(2).map((link) => (
            <li key={link.label}>
              <Link to={link.to} className={isActive(link.to) ? 'active' : ''}>
                {link.label}
              </Link>
            </li>
          ))}
          <li className="nav-mobile-cta">
            <Link to="/contact">Partner With Us</Link>
          </li>
        </ul>

        <button
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span />
          <span />
          <span />
        </button>
        <Link to="/contact" className="nav-cta">Partner With Us</Link>
      </nav>
    </header>
  );
};

export default Navbar;