import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../css/Hero.css'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* Left Content */}
        <div className={`hero-content ${isVisible ? 'fade-in' : ''}`}>
          <h1 className="hero-headline">
            Helping businesses grow through smart <span className="italic">strategy.</span>
          </h1>

          <p className="hero-description">
            Driven by purpose and powered by creativity, we help brands
            connect with their audience through meaningful storytelling and
            design that inspires action.
          </p>

          {/* CTA Buttons */}
          <div className="hero-buttons">
            <Link to="/subsidiaries" className="btn-quote">
              Get a Quote
            </Link>
            <a href="#about" className="btn-video">
              <span className="play-icon">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 7L0 14V0L12 7Z" fill="currentColor" />
                </svg>
              </span>
              Watch Video
            </a>
          </div>
        </div>

        {/* Right Images */}
        <div className={`hero-images ${isVisible ? 'slide-in' : ''}`}>
          {/* Top Image with Badge */}
          <div className="image-card image-top">
            <img
              src="/img/img (1).jpg"
              alt="Team collaboration meeting"
            />
            <div className="badge-9k">
              <span className="badge-number">9k</span>
            </div>
          </div>

          {/* Bottom Rotated Image */}
          <div className="image-card image-bottom">
            <img
              src="/img/img (2).jpg"
              alt="Strategic planning with business elements"
            />
            {/* Arrow Button */}
            <div className="arrow-button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero