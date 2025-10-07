import React from 'react'
import '../css/hero.css'

const Hero = () => {
  return (
    <section className="hero">
        <div className="container ">
          <h1 className="$animate-on-scroll">Empowering businesses  <span>Welcome to GUE CYBER LIMITED</span></h1>
          <p className="$animate-on-scroll">
            Your comprehensive IT solutions partner. 
          </p>
          <p>From cybersecurity and
            software development to IT training and educational technology
            services. Empowering businesses and students across Wannue, Tarka.</p>
        
          <div className="hero-btn-container">
            <button> <a href="#">Get Started</a> </button> 
            <button className='hero-secondary-btn'>
                <a
                  href="#services"
                  className=" $animate-on-scroll"
                 >
            Discover Our Services
                </a>
          </button>
          </div>
          

        </div>
        <div className="hero-cards-container">
            
        </div>
      </section>
  )
}

export default Hero
