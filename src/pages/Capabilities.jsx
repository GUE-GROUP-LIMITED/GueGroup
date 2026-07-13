import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/capabilities.css';

const Capabilities = () => {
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

  const capabilities = [
    {
      title: 'Artificial Intelligence Systems',
      description: 'Advanced AI and machine learning solutions for enterprise automation and decision support.',
      icon: '🤖'
    },
    {
      title: 'Enterprise Technology Infrastructure',
      description: 'Secure, scalable cloud and infrastructure solutions for digital transformation.',
      icon: '☁️'
    },
    {
      title: 'Automotive Engineering',
      description: 'Vehicle design, refurbishment, and engineering solutions for mobility.',
      icon: '🚗'
    },
    {
      title: 'Industrial Manufacturing',
      description: 'Production systems, equipment fabrication, and manufacturing support.',
      icon: '🏭'
    },
    {
      title: 'Engineering Procurement',
      description: 'Technical procurement services and equipment supply for industrial operations.',
      icon: '⚙️'
    },
    {
      title: 'Infrastructure Development',
      description: 'Industrial real estate, parks, and logistics infrastructure solutions.',
      icon: '🏗️'
    }
  ];

  return (
    <main className="capabilities-page">
      <Navbar />

      <section className="capabilities-hero">
        <div className="hero-container">
          <span className="hero-badge">Group Capabilities</span>
          <h1>Capabilities That Support the Operating Model</h1>
          <p>
            Gue Group Limited brings together expertise across technology, mobility, engineering,
            infrastructure, education, and smart agriculture to support growth across the Group.
          </p>
        </div>
      </section>

      <section className="capabilities-content">
        <div className="capabilities-container">
          <div className="capabilities-lead animate-on-scroll">
            <div className="capabilities-lead__copy">
              <span className="section-label">Execution focus</span>
              <h2>Capabilities are organized to translate strategy into operating capacity.</h2>
              <p>
                The Group’s capabilities sit behind the companies and platforms, creating the shared
                systems that make delivery more repeatable and scalable.
              </p>
            </div>
            <div className="capabilities-lead__cards">
              <article>
                <strong>Group-wide</strong>
                <p>Shared capability areas that support multiple businesses and projects.</p>
              </article>
              <article>
                <strong>Delivery-led</strong>
                <p>Focused on implementation, not just planning or conceptual positioning.</p>
              </article>
              <article>
                <strong>Future-ready</strong>
                <p>Built to support new ventures, partnerships, and operating models over time.</p>
              </article>
            </div>
          </div>

          <div className="capabilities-intro animate-on-scroll">
            <h2>Core Capability Areas</h2>
            <p>
              These capability areas help the Group modernize operations, build capacity, and deliver
              cross-sector value through shared execution strengths.
            </p>
          </div>

          <div className="capabilities-grid">
            {capabilities.map((cap, idx) => (
              <div key={idx} className="capability-card animate-on-scroll">
                <div className="cap-icon">{cap.icon}</div>
                <h3>{cap.title}</h3>
                <p>{cap.description}</p>
              </div>
            ))}
          </div>

          <div className="capabilities-focus animate-on-scroll">
            <h2>Capability Priorities</h2>
            <div className="focus-grid">
              <div className="focus-item">
                <h4>Digital Transformation</h4>
                <p>Cloud migration, AI integration, and enterprise technology modernization.</p>
              </div>
              <div className="focus-item">
                <h4>Industrial Solutions</h4>
                <p>Engineering services, automotive refurbishment, and manufacturing systems.</p>
              </div>
              <div className="focus-item">
                <h4>Infrastructure Development</h4>
                <p>Industrial parks, logistics hubs, and strategic real estate development.</p>
              </div>
              <div className="focus-item">
                <h4>Systems Integration</h4>
                <p>Cross-platform solutions combining technology and engineering expertise.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Capabilities;

