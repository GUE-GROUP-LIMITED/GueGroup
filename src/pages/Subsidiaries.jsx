import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';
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
            <span className="subs-badge">Our Portfolio</span>
            <h1>Our <span className="highlight">Subsidiaries</span></h1>
            <p className="subs-hero-desc">
              GUE Group operates through specialized subsidiaries, each focused on delivering excellence
              in their respective sectors - from cybersecurity and engineering to sustainable real estate development.
            </p>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="stat-val">3</span>
                <span className="stat-lbl">Companies</span>
              </div>
              <div className="hero-stat">
                <span className="stat-val">50+</span>
                <span className="stat-lbl">Projects</span>
              </div>
              <div className="hero-stat">
                <span className="stat-val">15+</span>
                <span className="stat-lbl">Years Exp.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subsidiaries Content */}
      <section className="subs-content">
        <div className="subs-container">

          {/* Cards Grid */}
          <div className="subs-grid">
            {companies.map((company, index) => (
              <div key={company.slug} className="sub-card animate-on-scroll" style={{ animationDelay: `${index * 0.15}s` }}>

                {/* Card Header */}
                <div className="sub-card-header">
                  <div className="sub-identity">
                    <div className={`sub-icon ${company.slug}`}>
                      {company.slug === 'gue-cyber' && (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                          <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" />
                          <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {company.slug === 'gue-engineering' && (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                          <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      )}
                      {company.slug === 'gue-realty' && (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                          <path d="M3 21H21M5 21V7L13 3V21M13 21H19V11L13 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    <div className="sub-name-info">
                      <h2>{company.name}</h2>
                      <span className="sub-tagline">{company.tagline}</span>
                    </div>
                  </div>
                  <span className="sub-year">{company.slug === 'gue-realty' ? 'Est. 2025' : 'Est. 2010'}</span>
                </div>

                {/* Specialization Badge */}
                <div className="specialization">
                  <span className={`spec-badge ${company.slug}`}>{company.specialization}</span>
                </div>

                {/* Description */}
                <p className="sub-description">{company.description}</p>

                {/* Key Stats */}
                <div className="sub-stats">
                  {company.keyStats.map((stat, idx) => (
                    <div key={idx} className="sub-stat-item">
                      <span className="ss-value">{stat.value}</span>
                      <span className="ss-label">{stat.label}</span>
                    </div>
                  ))}
                </div>

                {/* Services */}
                <div className="sub-services">
                  <h4>Core Services</h4>
                  <ul className="services-list">
                    {company.services.map((service, idx) => (
                      <li key={idx}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sub-cta"
                  aria-label={`Visit ${company.name} website`}
                >
                  Explore {company.name}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="page-cta animate-on-scroll">
            <div className="page-cta-inner">
              <h3>Ready to work with our <span className="highlight">subsidiaries?</span></h3>
              <p>
                Connect with GUE Group to find the right subsidiary for your specific needs.
                Our integrated approach ensures seamless collaboration across all our companies.
              </p>
              <div className="cta-buttons">
                <Link to="/#contact" className="cta-primary">
                  Contact GUE Group
                </Link>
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
