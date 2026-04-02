import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/insights.css';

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
    <main className="insights-page">
      <Navbar />

      <section className="insights-hero">
        <div className="hero-container">
          <span className="hero-badge">Insights</span>
          <h1>Industry Knowledge</h1>
          <p>
            GUE GROUP LIMITED shares expertise on technology innovation, industrial development, and
            infrastructure solutions shaping Africa's economic future.
          </p>
        </div>
      </section>

      <section className="insights-content">
        <div className="insights-container">
          <div className="insights-intro animate-on-scroll">
            <h2>Latest Insights</h2>
            <p>
              Explore industry analysis, technology innovations, and engineering developments
              that are transforming African industries.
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
                <a href="#" className="read-more">
                  Read More
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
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

