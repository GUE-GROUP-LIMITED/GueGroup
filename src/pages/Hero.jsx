import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import companies from '../data/companies'
import '../css/Hero.css'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)

    // Scroll animation observer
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

    // Observe stat cards
    const cards = document.querySelectorAll('.stat-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, [])

  return (
    <section className="hero-section">
      {/* Decorative floating icons */}
      <div className="floating-icons">
        <div className="floating-icon icon-1">
          <i className="bi bi-shield-check"></i>
        </div>
        <div className="floating-icon icon-2">
          <i className="bi bi-gear"></i>
        </div>
        <div className="floating-icon icon-3">
          <i className="bi bi-graph-up"></i>
        </div>
        <div className="floating-icon icon-4">
          <i className="bi bi-laptop"></i>
        </div>
      </div>

      <div className="hero-container">
        {/* Main Hero Content */}
        <div className={`hero-main-content ${isVisible ? 'fade-in' : ''}`}>
          <h1 className="hero-main-title">GUE Group — Diversified Holdings Company</h1>

          <p className="hero-subtitle">
            GUE Group is a strategic holdings company managing specialist subsidiaries in cybersecurity, systems engineering, and
            real-estate services. Explore our portfolio companies to find the right expertise for your organisation.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta-buttons">
            <Link to="/services" className="btn-get-started" aria-label="Explore our companies">Explore our companies</Link>
            <a href="#contact" className="btn-try-demo" aria-label="Contact GUE Group">Contact GUE Group</a>
            <Link to="/for-funders" className="btn-try-demo" aria-label="For Funders">For Funders</Link>
          </div>

          {/* Rating */}
          <div className="hero-rating">
            <div className="stars">
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <span className="rating-score">5.0</span>
            </div>
            <p className="rating-text">from 152+ reviews</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className={`hero-stats-cards ${isVisible ? 'slide-up' : ''}`}>
          {/* Card 1 - Image Card */}
          <div className="stat-card card-image">
            <img src="/img/img (2).jpg" alt="project" />
          </div>

          {/* Card 2 - Dark Card with Clients */}
          <div className="stat-card card-dark">
            <div className="card-content">
              <h2 className="card-number">100+</h2>
              <p className="card-label">Our Esteemed<br />Clients and<br />Partners</p>
            </div>
          </div>

          {/* Card 3 - Light Card with Projects */}
          <div className="stat-card card-light">
            <div className="card-icon">
              <i className="bi bi-folder"></i>
            </div>
            <div className="card-content">
              <p className="card-small-label">Total Projects</p>
              <h2 className="card-number-dark">1951+</h2>
              <p className="card-sublabel">Completed Projects</p>
            </div>
          </div>

          {/* Card 4 - Green Card with Years */}
          <div className="stat-card card-green">
            <div className="card-content">
              <h2 className="card-number-green">15+</h2>
              <p className="card-label-green">Years of<br />Dedicated<br />Service</p>
            </div>
          </div>

          {/* Card 5 - Dark Card with Solution */}
          <div className="stat-card card-dark-solution">
            <div className="card-icon-white">
              <i className="bi bi-check-circle"></i>
            </div>
            <div className="card-content">
              <p className="card-solution-text">Achieve Optimal<br />Efficiency and Boost<br />Production</p>
            </div>
          </div>
        </div>
      </div>

      {/* Subsidiary strip */}
      <div className="subsidiary-strip">
        <div className="subsidiary-container">
          {companies.map((c) => (
            <Link key={c.slug} to={`/companies/${c.slug}`} className="subsidiary-item" aria-label={`Learn more about ${c.name}`} title={c.short}>
              <img src={c.logo} alt={`${c.name} logo`} className="subsidiary-logo" loading="lazy" />
              <span className="subsidiary-name">{c.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero