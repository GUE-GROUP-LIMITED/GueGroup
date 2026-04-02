import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';
import '../css/subsidiaries.css';
import '../css/platforms.css';
const Subsidiaries = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const heroImages = [
    'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/3862627/pexels-photo-3862627.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/2833037/pexels-photo-2833037.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600'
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
            <span className="subs-badge">What We Do</span>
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
              Through our operating subsidiaries, GUE GROUP LIMITED delivers integrated solutions
              across seven structured sectors — combining digital capability, mobility,
              engineering execution, infrastructure development, education, and smart agriculture.
            </p>
          </div>

          <div className="sectors-grid">
            {companies.map((company, index) => (
              <article id={company.slug} key={index} className={`sector-card sector-company animate-on-scroll`}>
                <div className="sector-image">
                  <img src={company.image} alt={company.imageAlt} />
                  <div className="sector-image-overlay"></div>
                </div>
                <div className="sector-content">
                  <h2>{company.name}</h2>
                  <p className="sector-tagline">{company.tagline}</p>
                  <p className="sector-summary">{company.description}</p>
                  <ul className="sector-services">
                    {company.services.slice(0, 4).map((s, i) => (
                      <li key={i}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {s}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/contact?inquiry=${company.slug}`} className="sector-cta">
                    Learn More
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="page-cta animate-on-scroll">
            <div className="page-cta-inner">
              <h3>Ready to work with our <span className="highlight">subsidiaries?</span></h3>
              <p>
                Connect with GUE GROUP LIMITED to find the right business for your specific needs.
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

