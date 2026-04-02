import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../pages/Hero";
import companies from "../data/companies";
import "../css/strategy.css";

const Home = () => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const businessesHeroImages = [
    'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/3862619/pexels-photo-3862619.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/3935702/pexels-photo-3935702.jpeg?auto=compress&cs=tinysrgb&w=1200',
  ];

  useEffect(() => {
    const carouselTimer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % businessesHeroImages.length);
    }, 5000);

    return () => clearInterval(carouselTimer);
  }, [businessesHeroImages.length]);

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

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);


  return (

    <main>
      <header>
        <Navbar />
      </header>

      {/* Hero Section - Deck-Aligned */}
      <section className="hero-section">
        <div className="hero-container">
          <h1 className="hero-headline">
            Building an Integrated Multi-Sector Ecosystem
          </h1>
          <p className="hero-description">
            <strong>Technology • Engineering • Manufacturing • Mobility • Real Estate • Education • Smart Agriculture</strong>
          </p>
          <p className="hero-lead">
            We are a multi-sector holding company with fully structured subsidiaries across technology, mobility, engineering, real estate, manufacturing, education and smart agriculture, building an integrated ecosystem from production to distribution.
          </p>
        </div>
      </section>

      {/* Who We Are Section - Deck-Aligned */}
      <section className="who-we-are-section">
        <div className="who-we-are-container">
          <div className="who-we-are-content animate-on-scroll">
            <span className="section-badge">Who We Are</span>
            <h2>Multi-Sector Platform for Growth</h2>
            <ul>
              <li>Multi-sector holding company with fully structured subsidiaries</li>
              <li>Strong asset base: Land, infrastructure & operating companies</li>
              <li>Immediate & scalable revenue streams from diversified operations</li>
              <li>Integrated ecosystem from production to distribution across Africa</li>
            </ul>
            <Link to="/about" className="learn-more-btn">
              Learn More About Us
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Businesses Hero Carousel */}
      <section className="businesses-hero-section">
        <div className="carousel-container">
          <div className="carousel-track">
            {businessesHeroImages.map((image, index) => (
              <div 
                key={index} 
                className={`carousel-slide ${index === carouselIndex ? 'active' : ''}`}
                style={{ backgroundImage: `url(${image})` }}
              >
                <div className="carousel-overlay"></div>
              </div>
            ))}
          </div>
          <div className="carousel-indicators">
            {businessesHeroImages.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === carouselIndex ? 'active' : ''}`}
                onClick={() => setCarouselIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Our Businesses / Industries Section */}
      <section className="businesses-showcase-section" id="sectors">
        <div className="businesses-showcase-container">
          <div className="showcase-header animate-on-scroll">
            <span className="section-badge">What We Do</span>
            <h2>Seven Structured Operating Subsidiaries</h2>
            <p>Integrated capabilities across technology, mobility, engineering, real estate, manufacturing, education, and smart agriculture</p>
          </div>

          <div className="businesses-grid">
            {companies.map((company, index) => (
              <div key={index} className="business-showcase-card animate-on-scroll">
                <div className="card-badges">
                  <span className={`card-category category-${company.category.toLowerCase()}`}>{company.category}</span>
                  <span className={`card-stage stage-${company.stage.toLowerCase()}`}>{company.stage}</span>
                </div>
                <div className="card-image">
                  <img src={company.image} alt={company.imageAlt} />
                  <div className="card-overlay"></div>
                </div>
                <div className="card-content">
                  <h3>{company.name}</h3>
                  <p className="card-tagline">{company.tagline}</p>
                  <p className="card-founded">{company.founded}</p>
                  <p className="card-description">{company.description}</p>
                  <Link to={`/businesses?slug=${company.slug}`} className="card-link">
                    Explore {company.name.split(' ')[1]}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="timeline-container">
          <div className="timeline-header animate-on-scroll">
            <span className="section-badge">Our Journey</span>
            <h2>Building Africa's Future, One Platform at a Time</h2>
            <p>From our founding in 2010 through today, GUE GROUP LIMITED has grown from specialized expertise to an integrated industrial and technology ecosystem</p>
          </div>

          <div className="timeline-track">
            <div className="timeline-item animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>2010</h3>
                <p className="timeline-business">GUE Cyber Limited</p>
                <p>Foundation in cybersecurity and digital systems expertise</p>
              </div>
            </div>

            <div className="timeline-item animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>2020</h3>
                <p className="timeline-business">GUE Engineering Limited</p>
                <p>Expansion into engineering services and mobility-linked technical operations</p>
              </div>
            </div>

            <div className="timeline-item animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>2025</h3>
                <p className="timeline-business">GUE Realty Limited</p>
                <p>Expansion into industrial real estate and infrastructure development</p>
              </div>
            </div>

            <div className="timeline-item animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>2026</h3>
                <p className="timeline-business">GUE Mobility Limited, GUE Industrial Parks Ltd, GUE Educational Limited, GUE Smart Farming Ltd</p>
                <p>Launch of mobility, industrial infrastructure, education, and smart agriculture subsidiaries</p>
              </div>
            </div>

            <div className="timeline-item future animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>Future</h3>
                <p className="timeline-business">New Strategic Platforms</p>
                <p>Expansion into emerging technology and infrastructure opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="strategy-section">
        <div className="strategy-container">
          <div className="strategy-intro animate-on-scroll">
            <span className="strategy-badge">Our Strategic Platforms</span>
            <h2>Integrated Multi-Sector Platforms for the Next African Economy</h2>
            <p>
              Our mission is to combine innovation, engineering expertise, and strategic sector integration
              to build sustainable solutions that power Africa's next generation of industry.
            </p>
          </div>

          <div className="what-we-build animate-on-scroll">
            <h3>What We Build</h3>
            <div className="build-pill-grid">
              <span>Artificial intelligence and digital infrastructure</span>
              <span>Automotive engineering and vehicle refurbishment</span>
              <span>Industrial manufacturing systems</span>
              <span>Mobility and transportation platforms</span>
              <span>Technical education and workforce development</span>
              <span>Smart agriculture and agro-industrial systems</span>
              <span>Logistics and industrial infrastructure</span>
              <span>Energy and technology innovation</span>
            </div>
          </div>
        </div>
      </section>

      <section className="strategy-section">
        <div className="strategy-container">
          <div className="strategy-intro animate-on-scroll">
            <span className="strategy-badge">Group Vision</span>
            <h2>Building an integrated multi-sector ecosystem</h2>
            <p>
              GUE GROUP LIMITED is building an integrated multi-sector ecosystem designed to support
              Africa's industrial growth and global competitiveness.
            </p>
            <p>
              The group integrates technology, mobility, engineering, real estate, manufacturing,
              education, and smart agriculture to deliver scalable solutions across multiple sectors.
            </p>
            <p>
              Our long-term goal is to develop platforms that support innovation, manufacturing,
              mobility, and logistics across Africa and international markets.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Home;

