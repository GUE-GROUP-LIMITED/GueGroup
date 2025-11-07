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

  // Calculate combined stats from all subsidiaries
  const totalProjects = companies.reduce((total, company) => {
    const projectCount = company.keyStats.find(stat => stat.label.includes('Projects'))?.value || '0';
    const numValue = parseInt(projectCount.replace(/\D/g, '')) || 0;
    return total + numValue;
  }, 0);

  const totalClients = companies.reduce((total, company) => {
    const clientStat = company.keyStats.find(stat =>
      stat.label.includes('Clients') || stat.label.includes('Happy')
    );
    if (clientStat) {
      const numValue = parseInt(clientStat.value.replace(/\D/g, '')) || 0;
      return total + numValue;
    }
    return total;
  }, 0);

  return (
    <section className="hero-section">
      {/* Decorative floating icons representing different sectors */}
      <div className="floating-icons">
        <div className="floating-icon icon-1" title="Cybersecurity">
          <i className="bi bi-shield-check"></i>
        </div>
        <div className="floating-icon icon-2" title="Engineering">
          <i className="bi bi-gear"></i>
        </div>
        <div className="floating-icon icon-3" title="Real Estate">
          <i className="bi bi-building"></i>
        </div>
        <div className="floating-icon icon-4" title="Growth">
          <i className="bi bi-graph-up"></i>
        </div>
      </div>

      <div className="hero-container">
        {/* Main Hero Content */}
        <div className={`hero-main-content ${isVisible ? 'fade-in' : ''}`}>
          <h1 className="hero-main-title">GUE Group</h1>
          <h2 className="hero-subtitle-main">Diversified Holdings Company</h2>

          <p className="hero-subtitle">
            Strategic parent company managing specialist subsidiaries across cybersecurity, engineering, and sustainable real estate development.
            Our portfolio companies deliver innovative solutions to businesses and institutions throughout Africa and beyond.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta-buttons">
            <Link to="/subsidiaries" className="btn-get-started" aria-label="Explore our subsidiaries">
              Explore Our Subsidiaries
            </Link>
            <a href="#contact" className="btn-try-demo" aria-label="Contact GUE Group">
              Partner With Us
            </a>
          </div>

          {/* Trust indicators */}
          <div className="hero-trust-indicators">
            <div className="trust-item">
              <i className="bi bi-patch-check-fill"></i>
              <span>ESG Compliant</span>
            </div>
            <div className="trust-item">
              <i className="bi bi-award-fill"></i>
              <span>Industry Leaders</span>
            </div>
            <div className="trust-item">
              <i className="bi bi-globe2"></i>
              <span>Multi-Sector Portfolio</span>
            </div>
          </div>
        </div>

        {/* Stats Cards showcasing real subsidiary achievements */}
        <div className={`hero-stats-cards ${isVisible ? 'slide-up' : ''}`}>
          {/* Card 1 - Portfolio Overview */}
          <div className="stat-card card-primary">
            <div className="card-content">
              <h2 className="card-number">3</h2>
              <p className="card-label">Specialized<br />Portfolio<br />Companies</p>
            </div>
          </div>

          {/* Card 2 - Combined Projects */}
          <div className="stat-card card-dark">
            <div className="card-icon">
              <i className="bi bi-briefcase"></i>
            </div>
            <div className="card-content">
              <h2 className="card-number">{totalProjects}+</h2>
              <p className="card-label">Combined<br />Projects<br />Delivered</p>
            </div>
          </div>

          {/* Card 3 - Real Estate Value (GUE Realty is new) */}
          <div className="stat-card card-success">
            <div className="card-content">
              <h2 className="card-number-green">—</h2>
              <p className="card-label-green">GUE Realty<br />(launched 2025)</p>
            </div>
          </div>

          {/* Card 4 - Client Base */}
          <div className="stat-card card-light">
            <div className="card-icon">
              <i className="bi bi-people-fill"></i>
            </div>
            <div className="card-content">
              <p className="card-small-label">Happy Clients</p>
              <h2 className="card-number-dark">{totalClients > 0 ? `${totalClients}+` : '50+'}</h2>
              <p className="card-sublabel">Satisfied Customers</p>
            </div>
          </div>

          {/* Card 5 - Geographic Reach */}
          <div className="stat-card card-info">
            <div className="card-icon-white">
              <i className="bi bi-geo-alt-fill"></i>
            </div>
            <div className="card-content">
              <h2 className="card-number">1</h2>
              <p className="card-solution-text">Countries<br />Served<br />(Primarily Nigeria)</p>
            </div>
          </div>

          {/* Card 6 - Sector Coverage */}
          <div className="stat-card card-gradient">
            <div className="card-content">
              <div className="sector-icons">
                <i className="bi bi-shield-check" title="Cybersecurity"></i>
                <i className="bi bi-gear-fill" title="Engineering"></i>
                <i className="bi bi-building" title="Real Estate"></i>
              </div>
              <p className="card-solution-text">Multi-Sector<br />Excellence &<br />Innovation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero