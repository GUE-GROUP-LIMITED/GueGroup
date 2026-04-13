import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/subsidiaries.css';
import '../css/platforms.css';
const Subsidiaries = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const heroImages = [
    'https://images.pexels.com/photos/3862630/pexels-photo-3862630.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=1600'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [heroImages.length]);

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
    <main className="subsidiaries-page">
      <Navbar />

      {/* Hero Section */}
      <section className="subs-hero">
        <div className="subs-hero-slides" aria-hidden="true">
          {heroImages.map((image, index) => (
            <div
              key={image}
              className={`subs-hero-slide ${index === heroIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
        </div>
        <div className="subs-hero-overlay"></div>
        <div className="subs-hero-container">
          <div className="subs-hero-content animate-on-scroll">
            <span className="subs-badge">Group Structure</span>
            <h1>Our <span className="highlight">Subsidiaries</span></h1>
            <p className="subs-hero-desc">
              GUE GROUP LIMITED is a multi-sector holding company with fully
              structured subsidiaries across technology, mobility, engineering, real estate,
              manufacturing, education and smart agriculture.
            </p>
            <div className="subs-hero-dots" aria-label="Hero image controls">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`subs-dot ${index === heroIndex ? 'active' : ''}`}
                  onClick={() => setHeroIndex(index)}
                  aria-label={`Show hero image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="subs-content">
        <div className="subs-container">

          <div className="sectors-intro animate-on-scroll">
            <p>
              Subsidiary operating details are presented on the Sectors and Investor Relations pages.
              This page provides a structural view of the group.
            </p>
          </div>

          <div className="page-cta animate-on-scroll">
            <div className="page-cta-inner">
              <h3>Ready to work with our <span className="highlight">subsidiaries?</span></h3>
              <p>
                Connect with GUE GROUP LIMITED to find the right subsidiary for your specific needs.
              </p>
              <div className="cta-buttons">
                <Link to="/contact" className="cta-primary">Contact GUE GROUP LIMITED</Link>
                <Link to="/investor-relations" className="cta-outline">
                  Corporate Structure
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Subsidiaries;

