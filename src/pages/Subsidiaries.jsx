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

    // Observe all subsidiary cards
    const cards = document.querySelectorAll('.subsidiary-card');
    cards.forEach(card => observer.observe(card));

    // Observe header
    const header = document.querySelector('.subsidiaries-header');
    if (header) observer.observe(header);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="subsidiaries-main">
      <header>
        <Navbar />
      </header>
      <section className="subsidiaries-section" id="subsidiaries">
        <div className="subsidiaries-container">
          {/* Header */}
          <div className="subsidiaries-header">
            <h2 className="subsidiaries-title">GUE Group — Our Subsidiaries</h2>
            <p className="subsidiaries-subtitle">
              GUE Group is a holdings company managing subsidiaries delivering technology and professional services across cybersecurity, engineering,
              and real estate. Below are our portfolio companies and the specialized services they provide.
            </p>
          </div>

          {/* Subsidiary Cards Grid generated from companies registry */}
          <div className="subsidiaries-grid">
            {companies.map((c) => (
              <div key={c.slug} className="subsidiary-card subsidiary-card-standard">
                <div className="subsidiary-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img src={c.logo} alt={`${c.name} logo`} style={{ width: 48, height: 48, borderRadius: 6 }} />
                    <h3 className="subsidiary-card-title">{c.name}</h3>
                  </div>
                  <p className="subsidiary-card-description">Subsidiary of GUE Group</p>
                </div>

                <div className="subsidiary-card-body">
                  <div style={{ marginBottom: 12 }}>
                    <strong>Specialized Services:</strong>
                  </div>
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

                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" aria-label={`Visit ${c.name} website`}>
                    Visit Website <i className="bi bi-external-link"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="subsidiaries-cta">
            <h3>Interested in Working with Our Subsidiaries?</h3>
            <p>Contact GUE Group to connect with the right subsidiary for your needs.</p>
            <a href="/#contact" className="subsidiaries-cta-button">
              Contact GUE Group
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default Subsidiaries;
