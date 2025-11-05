import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';
import { Link } from 'react-router-dom';
import '../css/services.css';

const Services = () => {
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

    // Observe all service cards
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => observer.observe(card));

    // Observe header
    const header = document.querySelector('.services-header');
    if (header) observer.observe(header);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="services-main">
      <header>
        <Navbar />
      </header>
      <section className="services-section" id="services">
        <div className="services-container">
          {/* Header */}
          <div className="services-header">
            <h2 className="services-title">GUE Group — Our Companies & Services</h2>
            <p className="services-subtitle">
              GUE Group is a holdings company managing subsidiaries delivering technology and professional services across cybersecurity, engineering,
              and real estate. Below are our portfolio companies and the services they provide.
            </p>
          </div>

          {/* Service Cards Grid generated from companies registry */}
          <div className="services-grid">
            {companies.map((c) => (
              <div key={c.slug} className="service-card service-card-standard">
                <div className="service-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img src={c.logo} alt={`${c.name} logo`} style={{ width: 48, height: 48, borderRadius: 6 }} />
                    <h3 className="service-card-title">{c.name}</h3>
                  </div>
                  <p className="service-card-description">{c.short}</p>
                </div>

                <div className="service-card-body">
                  <ul className="feature-list">
                    {c.services.map((s, idx) => (
                      <li key={idx}><i className="bi bi-check-circle"></i> {s}</li>
                    ))}
                  </ul>
                  {/* Technical details: legacy services */}
                  {c.legacyServices && (
                    <div style={{ marginTop: 12 }}>
                      <strong>Technical services (detailed)</strong>
                      <ul>
                        {c.legacyServices.map((ls, j) => <li key={j}>{ls}</li>)}
                      </ul>
                    </div>
                  )}
                  {/* Funding alignment badges */}
                  {c.alignedPrograms && (
                    <div className="alignment-row" style={{ marginTop: 12 }}>
                      {c.alignedPrograms.map((ap, i) => (
                        <span key={i} className="badge badge-info" style={{ marginRight: 8 }}>
                          {ap.bank}: {ap.programs.join(', ')}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: 12 }}>
                  <Link to={`/companies/${c.slug}`} className="service-card-button btn btn-primary" aria-label={`Learn more about ${c.name}`}>Learn more about {c.name}</Link>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="services-cta">
            <a href="/#contact" className="services-cta-button">
              Get Started Today
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default Services;
