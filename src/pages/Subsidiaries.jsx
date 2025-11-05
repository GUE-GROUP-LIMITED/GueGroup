import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';
import '../css/subsidiaries.css';

const Subsidiaries = () => {
  useEffect(() => {
    // Scroll animation observer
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

    // Observe all animated elements
    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="subsidiaries-page">
      <Navbar />

      {/* Hero Section */}
      <section className="subsidiaries-hero">
        <div className="container">
          <div className="subsidiaries-hero-content animate-on-scroll">
            <h1>Our Subsidiaries</h1>
            <p className="hero-description">
              GUE Group operates through specialized subsidiaries, each focused on delivering excellence
              in their respective sectors - from cybersecurity and engineering to sustainable real estate development.
            </p>
          </div>
        </div>
      </section>

      {/* Subsidiaries Grid */}
      <section className="subsidiaries-content">
        <div className="container">
          <div className="subsidiaries-grid">
            {companies.map((company, index) => (
              <div key={company.slug} className={`subsidiary-card animate-on-scroll`} style={{ animationDelay: `${index * 0.2}s` }}>

                {/* Company Header */}
                <div className="subsidiary-header">
                  <div className="company-identity">
                    <img src={company.logo} alt={`${company.name} logo`} className="company-logo" />
                    <div className="company-info">
                      <h2 className="company-name">{company.name}</h2>
                      <p className="company-tagline">{company.tagline}</p>
                      <span className="specialization-badge">{company.specialization}</span>
                    </div>
                  </div>
                </div>

                {/* Company Description */}
                <div className="subsidiary-description">
                  <p>{company.description}</p>
                </div>

                {/* Key Statistics */}
                <div className="key-stats">
                  <h4>Key Achievements</h4>
                  <div className="stats-grid">
                    {company.keyStats.map((stat, idx) => (
                      <div key={idx} className="stat-item">
                        <span className="stat-value">{stat.value}</span>
                        <span className="stat-label">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Services */}
                <div className="services-section">
                  <h4>Core Services</h4>
                  <ul className="services-list">
                    {company.services.map((service, idx) => (
                      <li key={idx} className="service-item">
                        <i className="bi bi-check-circle-fill"></i>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="subsidiary-cta">
                  <a
                    href={company.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="visit-website-btn"
                    aria-label={`Visit ${company.name} website`}
                  >
                    Explore {company.name}
                    <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA Section */}
          <div className="contact-cta animate-on-scroll">
            <div className="cta-content">
              <h3>Ready to Work with Our Subsidiaries?</h3>
              <p>
                Connect with GUE Group to find the right subsidiary for your specific needs.
                Our integrated approach ensures seamless collaboration across all our companies.
              </p>
              <a href="/#contact" className="cta-button">
                Contact GUE Group
                <i className="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Subsidiaries;
