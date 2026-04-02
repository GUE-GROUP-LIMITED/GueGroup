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

  const projects = [
    {
      category: 'Engineering',
      title: 'Industrial Systems Integration',
      description: 'Automation and technical solutions for manufacturing operations.'
    },
    {
      category: 'Technology',
      title: 'Enterprise Digital Transformation',
      description: 'Cloud infrastructure and cybersecurity implementations.'
    },
    {
      category: 'Infrastructure',
      title: 'Real Estate Development',
      description: 'Strategic property development and industrial park initiatives.'
    }
  ];

  return (
    <main className="projects-page">
      <Navbar />

      <section className="projects-hero">
        <div className="hero-container">
          <span className="hero-badge">Our Projects</span>
          <h1>Delivered Solutions</h1>
          <p>
            GUE GROUP LIMITED delivers integrated solutions across engineering, technology, and infrastructure
            that drive growth and industrial development.
          </p>
        </div>
      </section>

      <section className="projects-content">
        <div className="projects-container">
          <div className="projects-intro animate-on-scroll">
            <h2>Completed and Ongoing Initiatives</h2>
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

