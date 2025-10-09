import React, { useEffect, useState } from 'react'
import '../css/hero.css'

// Keep both sections: advanced animated hero and the Ui-Update cards/CTA
const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentText, setCurrentText] = useState(0)

  const heroTexts = [
    'Cybersecurity Excellence',
    'Engineering Innovation',
    'Industrial Solutions',
    'Educational Excellence',
    'Estate Management'
  ]

  const stats = [
    { number: '500+', label: 'Clients Protected' },
    { number: '99.9%', label: 'Uptime Guarantee' },
    { number: '24/7', label: 'Support Available' },
    { number: '10+', label: 'Years Experience' }
  ]

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % heroTexts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Advanced animated hero (rotating text + stats) */}
      <section className="hero-advanced">
        <div className="hero-bg">
          <div className="hero-particles" />
          <div className="hero-gradient" />
        </div>

        <div className="hero-content">
          <div className="container">
            <div className={`hero-main ${isVisible ? 'animate-in' : ''}`}>
              <div className="hero-badge">
                <span className="badge-dot" />
                <span>Trusted by Industry Leaders</span>
              </div>

              <h1 className="hero-title">
                Securing Tomorrow,
                <br />
                <span className="hero-highlight">Delivering Today</span>
              </h1>

              <div className="hero-dynamic-text">
                <span>Leading in </span>
                <span className="rotating-text" key={currentText}>{heroTexts[currentText]}</span>
              </div>

              <p className="hero-description">
                GUE is a group of companies that delivers comprehensive solutions across Cybersecurity, Engineering,
                Industries, Education, and Estates. We protect what matters most while driving innovation for tomorrow's challenges.
              </p>

              <div className="hero-actions">
                <a href="#services" className="btn-primary-hero">
                  <span>Explore Solutions</span>
                  <i className="bi bi-arrow-right" />
                </a>
                <a href="#contact" className="btn-secondary-hero">
                  <i className="bi bi-play-circle" />
                  <span>Watch Demo</span>
                </a>
              </div>

              <div className="hero-trust">
                <span className="trust-text">Trusted by</span>
                <div className="trust-logos">
                  <div className="trust-logo">Enterprise</div>
                  <div className="trust-logo">Government</div>
                  <div className="trust-logo">Education</div>
                </div>
              </div>
            </div>

            <div className={`hero-stats ${isVisible ? 'animate-stats' : ''}`}>
              {stats.map((stat, index) => (
                <div key={index} className="stat-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-arrow">
            <i className="bi bi-chevron-down" />
          </div>
          <span>Scroll to explore</span>
        </div>
    

        <div className="animate-on-scroll hero-cards-container">
          <div className="animate-on-scroll card-customers">
            <h1 className="text-white">100+</h1>
            <p>Our Esteemed <br />Clients and <br />Partners</p>
          </div>

          <div className="animate-on-scroll card-project">
            <img src="/img/img (1).jpg" alt="project" />
            <h1>10+</h1>
            <p>Total Projects</p>
            <p>Progress in the last couple months</p>
          </div>

          <div className="animate-on-scroll card-experience">
            <h1>6+</h1>
            <p>Years of <br />Dedicated <br />Service</p>
          </div>

          <div className="animate-on-scroll card-solution">
            <img src="/img/online-presentation_18804821.png" alt="solution" />
            <p>IT support for Business <br />Student Tech Support</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero