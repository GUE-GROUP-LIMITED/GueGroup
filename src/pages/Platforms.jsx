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
            GUE Group is developing strategic platforms to drive innovation, industrial growth,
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
              The following platforms are under development and represent GUE Group's long-term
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
              <h3>GUE Mobility</h3>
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
              <h3>GUE Manufacturing</h3>
              <p className="platform-subtitle">Industrial Production</p>
              <ul className="platform-services">
                <li>Vehicle assembly</li>
                <li>Industrial equipment fabrication</li>
                <li>Mechanical and industrial manufacturing</li>
                <li>Engineering production systems</li>
              </ul>
              <p className="platform-desc">
                Development of manufacturing capabilities to support local industrial production,
                vehicle assembly, and engineering fabrication across the region.
              </p>
            </article>

            <article className="platform-card animate-on-scroll">
              <div className="platform-icon energy">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Energy</h3>
              <p className="platform-subtitle">Energy Technologies</p>
              <ul className="platform-services">
                <li>Electric mobility infrastructure</li>
                <li>Battery systems</li>
                <li>Clean energy technology platforms</li>
              </ul>
              <p className="platform-desc">
                Future development of energy technologies including electric mobility infrastructure,
                battery systems, and clean energy platforms.
              </p>
            </article>

            <article className="platform-card animate-on-scroll">
              <div className="platform-icon industrial">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M3 21H21M5 21V5L9 2L13 5V21M13 21H19V8L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Industrial Park</h3>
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
              direction of GUE Group. They are designed to drive innovation, industrial development,
              and infrastructure growth across Africa and international markets.
            </p>
          </div>

          <div className="platform-capabilities-intro animate-on-scroll">
            <h2>Core Capabilities</h2>
            <p>
              GUE Group combines digital technology, engineering execution, and infrastructure delivery
              to build integrated solutions for industrial growth.
            </p>
          </div>

          <div className="platform-capabilities-grid">
            {capabilities.map((capability, idx) => (
              <article key={idx} className="platform-capability-card animate-on-scroll">
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            ))}
          </div>

          <div className="platform-capabilities-focus animate-on-scroll">
            <h2>Key Focus Areas</h2>
            <div className="platform-focus-grid">
              <div className="platform-focus-item">
                <h4>Digital Transformation</h4>
                <p>Cloud migration, AI integration, and enterprise technology modernization.</p>
              </div>
              <div className="platform-focus-item">
                <h4>Industrial Solutions</h4>
                <p>Engineering services, automotive refurbishment, and manufacturing systems.</p>
              </div>
              <div className="platform-focus-item">
                <h4>Infrastructure Development</h4>
                <p>Industrial parks, logistics hubs, and strategic real estate development.</p>
              </div>
              <div className="platform-focus-item">
                <h4>Systems Integration</h4>
                <p>Cross-platform delivery that combines technology and engineering expertise.</p>
              </div>
            </div>
          </div>

          <div className="platform-projects-intro animate-on-scroll">
            <h2>Completed and Ongoing Projects</h2>
            <p>
              Alongside platform development, GUE Group delivers active engineering, technology,
              and infrastructure projects that create measurable outcomes for clients and partners.
            </p>
          </div>

          <div className="platform-projects-categories">
            <div className="platform-category-section animate-on-scroll">
              <h3>Engineering Projects</h3>
              <div className="platform-project-list">
                <div className="platform-project-item">
                  <h4>Industrial Systems Integration</h4>
                  <p>Automation and technical solutions for manufacturing operations across multiple facilities.</p>
                </div>
                <div className="platform-project-item">
                  <h4>Vehicle Refurbishment Programs</h4>
                  <p>Fleet modernization and technical upgrade initiatives for commercial transport.</p>
                </div>
              </div>
            </div>

            <div className="platform-category-section animate-on-scroll">
              <h3>Technology Deployments</h3>
              <div className="platform-project-list">
                <div className="platform-project-item">
                  <h4>Enterprise Digital Transformation</h4>
                  <p>Cloud infrastructure, cybersecurity, and IT modernization implementations.</p>
                </div>
                <div className="platform-project-item">
                  <h4>Enterprise AI Integration</h4>
                  <p>Artificial intelligence systems and machine learning solutions for operations.</p>
                </div>
              </div>
            </div>

            <div className="platform-category-section animate-on-scroll">
              <h3>Infrastructure Development</h3>
              <div className="platform-project-list">
                <div className="platform-project-item">
                  <h4>Industrial Real Estate Development</h4>
                  <p>Strategic property development and industrial park initiatives.</p>
                </div>
                <div className="platform-project-item">
                  <h4>Logistics Infrastructure</h4>
                  <p>Commercial infrastructure and warehousing facility development.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="platform-projects-cta animate-on-scroll">
            <h3>Partnership Opportunities</h3>
            <p>
              Interested in collaborating on projects? We welcome partnerships with organizations
              seeking technology, engineering, and infrastructure solutions.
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
