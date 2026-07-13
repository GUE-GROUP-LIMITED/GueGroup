import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/platforms.css';

const Platforms = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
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
          <span className="hero-badge">Strategic Platforms</span>
          <h1>Long-Term Group Building Blocks</h1>
          <p>
            Gue Group Limited is shaping long-term platforms that support industrial growth,
            operational scale, and future expansion across Africa and beyond.
          </p>
          <p>
            These initiatives sit alongside the operating companies and point to where the Group is
            building capability next.
          </p>
        </div>
      </section>

      <section className="platforms-content">
        <div className="platforms-container">
          <div className="platforms-lead animate-on-scroll">
            <div className="platforms-lead__copy">
              <span className="section-label">Group roadmap</span>
              <h2>Platforms are how the Group prepares for the next phase of execution.</h2>
              <p>
                Each platform is conceived as an operating capability, not just an idea. The aim is to
                create repeatable systems that can support new business lines, infrastructure, and
                partnerships over time.
              </p>
            </div>
            <div className="platforms-lead__points">
              <article>
                <strong>Execution ready</strong>
                <p>Built to move from strategy into delivery with clear operating ownership.</p>
              </article>
              <article>
                <strong>Industry aligned</strong>
                <p>Focused on the sectors where the Group already has credibility and demand.</p>
              </article>
              <article>
                <strong>Partnership friendly</strong>
                <p>Structured to support collaboration, co-development, and long-term scale.</p>
              </article>
            </div>
          </div>

          <div className="platforms-intro animate-on-scroll">
            <h2>Current Platform Concepts</h2>
            <p>
              The following platform concepts are under development and represent the current strategic
              direction for future expansion.
            </p>
          </div>

          <div className="platforms-grid">
            <article className="platform-card animate-on-scroll">
              <div className="platform-icon mobility">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M2 7H22V13C22 16.3137 20.9483 19 18 19M2 7L4 19C4 20.1046 4.89543 21 6 21H18M2 7L6 2H18L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>Gue Mobility Limited</h3>
              <p className="platform-subtitle">Mobility and fleet systems</p>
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
              <h3>Gue Smart Farming Ltd</h3>
              <p className="platform-subtitle">Agricultural production systems</p>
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
              <h3>Gue Educational Limited</h3>
              <p className="platform-subtitle">Education and workforce development</p>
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
              <h3>Gue Industrial Parks Ltd</h3>
              <p className="platform-subtitle">Infrastructure and industrial estates</p>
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
            <h3>Development status</h3>
            <p>
              These platforms remain in development and are intended to support future group growth,
              partner engagement, and broader operating capacity.
            </p>
          </div>

          <div className="platform-projects-cta animate-on-scroll">
            <h3>Partnership Opportunities</h3>
            <p>
              Interested in collaborating on a platform or project? We welcome partnerships with
              organizations seeking integrated solutions across mobility, agriculture, education,
              and industrial infrastructure.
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

