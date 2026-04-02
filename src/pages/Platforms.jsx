import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/platforms.css';

const Platforms = () => {
  const capabilities = [
    {
      title: 'Artificial Intelligence Systems',
      description: 'Advanced AI and machine learning solutions for enterprise automation and decision support.'
    },
    {
      title: 'Enterprise Technology Infrastructure',
      description: 'Secure, scalable cloud and infrastructure solutions for digital transformation.'
    },
    {
      title: 'Automotive Engineering',
      description: 'Vehicle design, refurbishment, and engineering solutions for mobility.'
    },
    {
      title: 'Industrial Manufacturing',
      description: 'Production systems, equipment fabrication, and manufacturing support.'
    },
    {
      title: 'Engineering Procurement',
      description: 'Technical procurement services and equipment supply for industrial operations.'
    },
    {
      title: 'Infrastructure Development',
      description: 'Industrial real estate, parks, and logistics infrastructure solutions.'
    }
  ];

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
    <main className="platforms-page">
      <Navbar />

      <section className="platforms-hero">
        <div className="hero-container">
          <span className="hero-badge">Strategic Platforms & Projects</span>
          <h1>Long-Term Industrial Initiatives</h1>
          <p>
            GUE GROUP LIMITED is developing strategic platforms to drive innovation, industrial growth,
            and infrastructure development across Africa and global markets.
          </p>
          <p>
            These long-term initiatives represent the group's expansion direction in mobility,
            manufacturing, energy, and industrial infrastructure.
          </p>
        </div>
      </section>

      <section className="platforms-content">
        <div className="platforms-container">
          <div className="platforms-intro animate-on-scroll">
            <h2>Future Strategic Platforms</h2>
            <p>
              The following platforms are under development and represent GUE GROUP LIMITED's long-term
              strategic direction for industrial development and infrastructure growth.
            </p>
          </div>

          <div className="platforms-grid">
            <article className="platform-card animate-on-scroll">
              <div className="platform-icon mobility">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M2 7H22V13C22 16.3137 20.9483 19 18 19M2 7L4 19C4 20.1046 4.89543 21 6 21H18M2 7L6 2H18L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Mobility Limited</h3>
              <p className="platform-subtitle">Transportation and Fleet Solutions</p>
              <ul className="platform-services">
                <li>Fleet management platforms</li>
                <li>Vehicle refurbishment programs</li>
                <li>Commercial transport solutions</li>
                <li>Smart mobility systems</li>
              </ul>
              <p className="platform-desc">
                Development of mobility systems and transport solutions that enhance logistics,
                commercial operations, and public transportation across Africa.
              </p>
            </article>

            <article className="platform-card animate-on-scroll">
              <div className="platform-icon manufacturing">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M3 12H21M3 9H21M3 15H21M6 5H18C19.1046 5 20 5.89543 20 7V17C20 18.1046 19.1046 19 18 19H6C4.89543 19 4 18.1046 4 17V7C4 5.89543 4.89543 5 6 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Smart Farming Ltd</h3>
              <p className="platform-subtitle">Industrial Production</p>
              <ul className="platform-services">
                <li>Smart cultivation systems</li>
                <li>Farm infrastructure development</li>
                <li>Agro-processing enablement</li>
                <li>Farm-to-market logistics support</li>
              </ul>
              <p className="platform-desc">
                Development of smart agriculture capabilities to improve food security,
                agro-industrial supply chains, and resilient production systems.
              </p>
            </article>

            <article className="platform-card animate-on-scroll">
              <div className="platform-icon energy">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Educational Limited</h3>
              <p className="platform-subtitle">Education and Workforce Development</p>
              <ul className="platform-services">
                <li>Technical and vocational programs</li>
                <li>Workforce upskilling pathways</li>
                <li>STEM and digital learning initiatives</li>
              </ul>
              <p className="platform-desc">
                Development of education and talent systems that build the skilled workforce
                required for industrial expansion and long-term competitiveness.
              </p>
            </article>

            <article className="platform-card animate-on-scroll">
              <div className="platform-icon industrial">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M3 21H21M5 21V5L9 2L13 5V21M13 21H19V8L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Industrial Parks Ltd</h3>
              <p className="platform-subtitle">Infrastructure Development</p>
              <ul className="platform-services">
                <li>Industrial parks</li>
                <li>Manufacturing clusters</li>
                <li>Logistics hubs</li>
                <li>Production and warehousing facilities</li>
              </ul>
              <p className="platform-desc">
                Development of industrial infrastructure including parks, manufacturing clusters,
                and logistics hubs to support regional manufacturing and commerce.
              </p>
            </article>
          </div>

          <div className="platforms-note animate-on-scroll">
            <h3>Development Status</h3>
            <p>
              These platforms are currently under development and represent the long-term strategic
              direction of GUE GROUP LIMITED. They are designed to drive innovation, industrial development,
              and infrastructure growth across Africa and international markets.
            </p>
          </div>

          <div className="platform-projects-cta animate-on-scroll">
            <h3>Partnership Opportunities</h3>
            <p>
              Interested in collaborating on projects? We welcome partnerships with organizations
              seeking integrated solutions across technology, mobility, engineering, infrastructure,
              education, and smart agriculture.
            </p>
            <a href="/contact" className="platform-cta-button">
              Discuss Your Project
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Platforms;

