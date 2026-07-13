import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/insights.css';
import '../css/insights-brand.css';

const Insights = () => {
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

  const insights = [
    {
      category: 'Technology',
      title: 'Digital Transformation in African Industry',
      excerpt: 'How cloud technology and AI are reshaping manufacturing and enterprise operations.',
      date: 'March 2026'
    },
    {
      category: 'Engineering',
      title: 'Automotive Innovation and Vehicle Refurbishment',
      excerpt: 'Strategies for modernizing transport fleets and improving vehicle reliability.',
      date: 'February 2026'
    },
    {
      category: 'Infrastructure',
      title: 'Industrial Parks: Building Economic Zones',
      excerpt: 'Development strategies for industrial parks and manufacturing clusters across Africa.',
      date: 'January 2026'
    }
  ];

  return (
    <main className="insights-page insights-page--brand">
      <Navbar />

      <section className="insights-hero">
        <div className="hero-container">
          <span className="hero-badge">Group Insights</span>
          <h1>Ideas, Trends, and Execution Notes</h1>
          <p>
            Gue Group Limited shares perspective on technology innovation, industrial development,
            and infrastructure themes shaping the Group’s long-term direction.
          </p>
        </div>
      </section>

      <section className="insights-content">
        <div className="insights-container">
          <div className="insights-lead animate-on-scroll">
            <div className="insights-lead__copy">
              <span className="section-label">Editorial focus</span>
              <h2>Insights are used to explain how the Group thinks, builds, and scales.</h2>
              <p>
                The articles and topic areas below are less about marketing and more about how the
                business approaches growth, execution, and long-term opportunity.
              </p>
            </div>
            <div className="insights-lead__cards">
              <article>
                <strong>Practical</strong>
                <p>Centered on real operating themes rather than abstract commentary.</p>
              </article>
              <article>
                <strong>Strategic</strong>
                <p>Focused on the sectors, capabilities, and ideas that shape the Group.</p>
              </article>
              <article>
                <strong>Forward-looking</strong>
                <p>Built to capture where the business is moving next.</p>
              </article>
            </div>
          </div>

          <div className="insights-intro animate-on-scroll">
            <h2>Latest Notes</h2>
            <p>
              Explore selected commentary on technology, engineering, and infrastructure themes
              relevant to Gue Group Limited.
            </p>
          </div>

          <div className="insights-grid">
            {insights.map((insight, idx) => (
              <article key={idx} className="insight-card animate-on-scroll">
                <div className="insight-meta">
                  <span className="insight-category">{insight.category}</span>
                  <span className="insight-date">{insight.date}</span>
                </div>
                <h3>{insight.title}</h3>
                <p>{insight.excerpt}</p>
                <Link to="/contact" className="read-more">
                  Request Full Brief
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </article>
            ))}
          </div>

          <div className="insights-focus animate-on-scroll">
            <h2>Topic Areas</h2>
            <div className="topic-grid">
              <div className="topic-item">
                <h4>Technology Innovation</h4>
                <p>AI, cloud computing, and digital transformation strategies.</p>
              </div>
              <div className="topic-item">
                <h4>Industrial Development</h4>
                <p>Manufacturing, engineering solutions, and industrial automation.</p>
              </div>
              <div className="topic-item">
                <h4>Infrastructure</h4>
                <p>Real estate development, parks, and logistics infrastructure.</p>
              </div>
              <div className="topic-item">
                <h4>Economic Growth</h4>
                <p>Industrial competitiveness and sustainable economic development.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Insights;

