import React, { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/insights.css';

const Sustainability = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const sustainabilityHeroImages = [
    'https://images.pexels.com/photos/9875412/pexels-photo-9875412.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=1600'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % sustainabilityHeroImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [sustainabilityHeroImages.length]);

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

  const sustainabilityAreas = [
    {
      category: 'Environmental',
      title: 'Responsible Industrial Development',
      excerpt: 'We integrate sustainable engineering practices and resource-efficient operations across our sectors and operating companies.',
      date: '2026'
    },
    {
      category: 'Social',
      title: 'People and Community Impact',
      excerpt: 'We create local jobs, support technical training, and partner with communities where we operate.',
      date: '2026'
    },
    {
      category: 'Governance',
      title: 'Ethical and Transparent Operations',
      excerpt: 'We uphold strong governance standards, compliance frameworks, and accountable decision-making.',
      date: '2026'
    }
  ];

  return (
    <main className="insights-page">
      <Navbar />

      <section className="insights-hero">
        <div className="insights-hero-slides" aria-hidden="true">
          {sustainabilityHeroImages.map((image, index) => (
            <div
              key={image}
              className={`insights-hero-slide ${index === heroIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
        </div>
        <div className="insights-hero-overlay"></div>
        <div className="hero-container">
          <span className="hero-badge">Sustainability</span>
          <h1>Building Responsibly for the Long Term</h1>
          <p>
            Sustainability is embedded in how we deliver solutions across technology, mobility,
            engineering, real estate, manufacturing, education, and smart agriculture.
          </p>
          <div className="insights-hero-dots" aria-label="Sustainability hero image controls">
            {sustainabilityHeroImages.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`insights-dot ${index === heroIndex ? 'active' : ''}`}
                onClick={() => setHeroIndex(index)}
                aria-label={`Show sustainability hero image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="insights-content">
        <div className="insights-container">
          <div className="insights-intro animate-on-scroll">
            <h2>Our ESG Focus</h2>
            <p>
              Our sustainability approach is centered on environmental stewardship,
              social responsibility, and strong governance across all operations.
            </p>
          </div>

          <div className="insights-grid">
            {sustainabilityAreas.map((item, idx) => (
              <article key={idx} className="insight-card animate-on-scroll">
                <div className="insight-meta">
                  <span className="insight-category">{item.category}</span>
                  <span className="insight-date">{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
              </article>
            ))}
          </div>

          <div className="insights-focus animate-on-scroll">
            <h2>Sustainability Priorities</h2>
            <div className="topic-grid">
              <div className="topic-item">
                <h4>Environmental Performance</h4>
                <p>Cleaner operations, reduced waste, and more efficient resource use.</p>
              </div>
              <div className="topic-item">
                <h4>Workforce and Safety</h4>
                <p>Safe workplaces, capability development, and inclusive growth.</p>
              </div>
              <div className="topic-item">
                <h4>Community Value Creation</h4>
                <p>Local partnerships and impact-oriented development initiatives.</p>
              </div>
              <div className="topic-item">
                <h4>Governance and Compliance</h4>
                <p>Transparent reporting, ethical conduct, and responsible leadership.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Sustainability;

