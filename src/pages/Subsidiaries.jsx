import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/subsidiaries.css';
const Subsidiaries = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="subsidiaries-page">
      <Navbar />

      {/* Hero Section */}
      <section className="subs-hero">
        <div className="subs-hero-container">
          <div className="subs-hero-content animate-on-scroll">
            <span className="subs-badge">Holding company structure</span>
            <h1>Subsidiaries are now presented on the home page</h1>
            <p className="subs-hero-desc">
              Gue Group Limited operates nine subsidiaries across technology, financial inclusion, mobility, engineering,
              real estate, manufacturing, education, and smart agriculture. The current structure is
              presented on the home page and investor relations page.
            </p>
            <div className="subs-hero-dots" aria-label="Quick actions">
              <Link to="/#subsidiaries" className="subs-dot-link">View the home structure section</Link>
              <Link to="/investor-relations" className="subs-dot-link">Go to investor relations</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="subs-content">
        <div className="subs-container">
          <div className="subs-bridge animate-on-scroll">
            <h2>Structural view only</h2>
            <p>
              This page exists as a compatibility entry point. For the current subsidiary lineup,
              use the home page section or the investor relations page.
            </p>
          </div>

          <div className="page-cta animate-on-scroll">
            <div className="page-cta-inner">
              <h3>Need the right group contact?</h3>
              <p>
                Reach out and we’ll direct you to the operating company or group function that fits.
              </p>
              <div className="cta-buttons">
                <Link to="/contact" className="cta-primary">Contact Gue Group Limited</Link>
                <Link to="/" className="cta-outline">
                  Back to Home
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Subsidiaries;

