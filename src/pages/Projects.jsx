import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/projects.css';

const Projects = () => {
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
    <main className="projects-page">
      <Navbar />

      <section className="projects-hero">
        <div className="hero-container">
          <span className="hero-badge">Group Portfolio</span>
          <h1>Projects That Turn Capability Into Delivery</h1>
          <p>
            Gue Group Limited delivers integrated projects across engineering, technology, and infrastructure
            to support growth, execution, and industrial development.
          </p>
        </div>
      </section>

      <section className="projects-content">
        <div className="projects-container">
          <div className="projects-lead animate-on-scroll">
            <div className="projects-lead__copy">
              <span className="section-label">Execution record</span>
              <h2>Projects are where the Group’s ideas become visible outcomes.</h2>
              <p>
                The portfolio reflects the practical side of the business: delivery, implementation,
                and the operational work that supports the wider group structure.
              </p>
            </div>
            <div className="projects-lead__cards">
              <article>
                <strong>Operational</strong>
                <p>Focused on work that improves how businesses, assets, and systems perform.</p>
              </article>
              <article>
                <strong>Cross-sector</strong>
                <p>Spanning technology, mobility, infrastructure, and engineering delivery.</p>
              </article>
              <article>
                <strong>Partnership-ready</strong>
                <p>Structured to support collaboration with clients, operators, and investors.</p>
              </article>
            </div>
          </div>

          <div className="projects-intro animate-on-scroll">
            <h2>Completed and Ongoing Work</h2>
            <p>
              Our portfolio includes completed projects and ongoing initiatives across engineering,
              technology, and infrastructure development.
            </p>
          </div>

          <div className="projects-categories">
            <div className="category-section animate-on-scroll">
              <h3>Engineering Projects</h3>
              <div className="project-list">
                <div className="project-item">
                  <h4>Industrial Systems Integration</h4>
                  <p>Automation and technical solutions for manufacturing operations across multiple facilities.</p>
                </div>
                <div className="project-item">
                  <h4>Vehicle Refurbishment Programs</h4>
                  <p>Fleet modernization and technical upgrade initiatives for commercial transport.</p>
                </div>
              </div>
            </div>

            <div className="category-section animate-on-scroll">
              <h3>Technology Deployments</h3>
              <div className="project-list">
                <div className="project-item">
                  <h4>Enterprise Digital Transformation</h4>
                  <p>Cloud infrastructure, cybersecurity, and IT modernization implementations.</p>
                </div>
                <div className="project-item">
                  <h4>Enterprise AI Integration</h4>
                  <p>Artificial intelligence systems and machine learning solutions for operations.</p>
                </div>
              </div>
            </div>

            <div className="category-section animate-on-scroll">
              <h3>Infrastructure Development</h3>
              <div className="project-list">
                <div className="project-item">
                  <h4>Industrial Real Estate Development</h4>
                  <p>Strategic property development and industrial park initiatives.</p>
                </div>
                <div className="project-item">
                  <h4>Logistics Infrastructure</h4>
                  <p>Commercial infrastructure and warehousing facility development.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="projects-cta animate-on-scroll">
            <h3>Partnership Opportunities</h3>
            <p>
              Interested in collaborating on projects? We welcome partnerships with organizations
              seeking integrated solutions across technology, mobility, engineering, infrastructure,
              education, and smart agriculture.
            </p>
            <a href="/#contact" className="cta-button">
              Discuss Your Project
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Projects;

