import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../css/nav.css';

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navLinks = useMemo(
    () => [
      { label: 'About', to: '/about' },
      { label: 'Subsidiaries', to: { pathname: '/', hash: '#subsidiaries' } },
      { label: 'Leadership', to: '/about#leadership' },
      { label: 'Contact', to: '/contact' },
      { label: 'Explore', to: '/sectors', mobileOnly: true },
      { label: 'Sustainability', to: '/sustainability', optional: true },
      { label: 'Investors', to: '/investor-relations', optional: true },
    ],
    []
  );

  const isActive = (to) => {
    const path = typeof to === 'string' ? to.split('#')[0] : to.pathname;
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header>
      <nav className={`main-nav ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="nav-brand" aria-label="GUE Group Home">
          <div className="nav-logo">
            <img src="/img/logo.png" alt="GUE Group" />
          </div>
          <div>
            <div className="nav-name">GUE <em>Group</em></div>
            <div className="nav-sub">INNOVATE · BUILD · TRANSFORM</div>
          </div>
        </Link>

        <button
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => {
            const to = link.to;
            return (
              <li
                key={link.label}
                className={`${link.optional ? 'optional' : ''} ${link.mobileOnly ? 'mobile-only' : ''}`.trim()}
              >
                <Link
                  to={to}
                  className={isActive(link.to) ? 'active' : ''}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link to="/contact" className="nav-cta">Partner With Us</Link>
      </nav>
    </header>
  );
};

export default Navbar;