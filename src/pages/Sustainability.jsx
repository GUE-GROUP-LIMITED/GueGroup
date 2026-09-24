import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Users, ShieldCheck } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/insights.css';
import '../css/sustainability.css';

const Sustainability = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const sustainabilityHeroImages = [
    '/img/hero.png',
    '/img/img%20(5).jpg',
    '/img/img%20(4).jpg'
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
    <main className="insights-page sustainability-page">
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
            Sustainability runs through the Group's operating companies across technology, mobility,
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

      <section className="section section-dark sustainability-esg-spotlight">
        <div className="container">
          <div className="about-esg">
            <div className="about-esg__copy animate-on-scroll">
              <div className="badge badge--light">Sustainability</div>
              <h2>Group-wide responsibility and growth</h2>
              <p>
                The Group applies Environmental, Social, and Governance principles across its companies,
                from resource-efficient development to accountable digital operations.
              </p>
              <Link to="/contact" className="btn btn-accent">
                <span className="btn-arrow">Talk to Our Team <ArrowRight size={16} /></span>
              </Link>
            </div>

            <div className="about-esg__cards reveal-group">
              {[
                { Icon: Leaf, label: 'Environmental', desc: 'Green technology and sustainable practices embedded across all subsidiaries.' },
                { Icon: Users, label: 'Social', desc: 'Community development and workforce training across our regions.' },
                { Icon: ShieldCheck, label: 'Governance', desc: 'Transparent, ethical practices with clear reporting standards.' },
              ].map(({ Icon, label, desc }) => (
                <div className="esg-card animate-on-scroll" key={label}>
                  <div className="esg-card__icon"><Icon size={22} strokeWidth={1.5} /></div>
                  <h4>{label}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="insights-content">
        <div className="insights-container">
          <div className="sustainability-lead animate-on-scroll">
            <div className="sustainability-lead__copy">
              <div className="badge">Group-wide framework</div>
              <h2>Sustainability across the operating companies</h2>
              <p>
                At Gue Group, sustainability is part of how each business is structured, governed,
                and scaled across Nigeria and Belgium.
              </p>
            </div>

            <div className="sustainability-lead__stats" aria-label="Sustainability group highlights">
              <div className="sustainability-lead__stat">
                <strong>9</strong>
                <span>Active subsidiaries</span>
              </div>
              <div className="sustainability-lead__stat">
                <strong>2</strong>
                <span>Countries of operation</span>
              </div>
              <div className="sustainability-lead__stat">
                <strong>8</strong>
                <span>Strategic sectors</span>
              </div>
            </div>
          </div>

          <div className="insights-grid">
            {sustainabilityAreas.map((item, idx) => (
              <article key={idx} className={`insight-card animate-on-scroll insight-card--${item.category.toLowerCase()}`}>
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
            <h2>Group priorities</h2>
            <div className="topic-grid">
              <div className="topic-item">
                <h4>Resource Efficiency</h4>
                <p>Cleaner operations, reduced waste, and better use of energy and materials.</p>
              </div>
              <div className="topic-item">
                <h4>Workforce and Safety</h4>
                <p>Safe workplaces, capability development, and inclusive growth across the Group.</p>
              </div>
              <div className="topic-item">
                <h4>Community Value Creation</h4>
                <p>Local partnerships and practical impact in the markets where we operate.</p>
              </div>
              <div className="topic-item">
                <h4>Governance and Compliance</h4>
                <p>Transparent reporting, ethical conduct, and accountable leadership.</p>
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

