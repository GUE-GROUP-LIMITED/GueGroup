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
            Engineering Africa's digital and <span className="italic">industrial future.</span>
          </h1>

          <p className="hero-description">
            GUE GROUP LIMITED is a multi-sector holding company
            building scalable solutions for Africa and global markets through
            digital systems, mobility, engineering, industrial infrastructure,
            education, and smart agriculture.
          </p>

          {/* CTA Buttons */}
          <div className="hero-buttons">
            <Link to="/sectors" className="btn-quote">
              Sectors
            </Link>
            <Link to="/contact" className="btn-video">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Right Images */}
        <div className={`hero-images ${isVisible ? 'slide-in' : ''}`}>
          {/* Top Image with Badge */}
          <div className="image-card image-top">
            <img
              src="https://images.pexels.com/photos/8487399/pexels-photo-8487399.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="African women engineers in safety gear at a project site"
            />
          </div>

          {/* Bottom Rotated Image */}
          <div className="image-card image-bottom">
            <img
              src="https://images.pexels.com/photos/9162010/pexels-photo-9162010.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Construction professional at an African infrastructure site"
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
