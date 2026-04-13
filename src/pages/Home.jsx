import React, { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import "../css/strategy.css";

const Home = () => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const sectorHeroImages = [
    'https://images.pexels.com/photos/3862630/pexels-photo-3862630.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=1200',
  ];

  useEffect(() => {
    const carouselTimer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % sectorHeroImages.length);
    }, 5000);

    return () => clearInterval(carouselTimer);
  }, [sectorHeroImages.length]);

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
      <section className="hero-section home-hero-section">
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

      {/* Sectors Hero Carousel */}
      <section className="sectors-hero-section">
        <div className="carousel-container">
          <div className="carousel-track">
            {sectorHeroImages.map((image, index) => (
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
            {sectorHeroImages.map((_, index) => (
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

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="timeline-container">
          <div className="timeline-header animate-on-scroll">
            <span className="section-badge">Our Journey</span>
            <h2>Building Africa's Future, One Platform at a Time</h2>
            <p>From our founding in 2010 through today, GUE GROUP LIMITED—incorporated in 2024—has acquired and unified specialized subsidiaries into an integrated industrial and technology ecosystem</p>
          </div>

          <div className="timeline-track">
            <div className="timeline-item animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>2010</h3>
                <p className="timeline-subsidiary">GUE CYBER LIMITED</p>
                <p>Established as IT support enterprise. Pivoted to cybersecurity in 2025 and transitioned from sole proprietor to LLC structure</p>
              </div>
            </div>

            <div className="timeline-item animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>2020</h3>
                <p className="timeline-subsidiary">GUE ENGINEERING LIMITED</p>
                <p>Launched as Code-Snippet Enterprise, a software engineering firm. Became LLC in 2025 and expanded into broader engineering services and technical operations</p>
              </div>
            </div>

            <div className="timeline-item animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>2025</h3>
                <p className="timeline-subsidiary">GUE REALTY LIMITED</p>
                <p>Expansion into industrial real estate and infrastructure development</p>
              </div>
            </div>

            <div className="timeline-item animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>2026</h3>
                <p className="timeline-subsidiary">GUE MOBILITY LIMITED, GUE INDUSTRIAL PARKS LTD, GUE EDUCATIONAL LIMITED, GUE SMART FARMING LTD</p>
                <p>Launch of mobility, industrial infrastructure, education, and smart agriculture subsidiaries</p>
              </div>
            </div>

            <div className="timeline-item future animate-on-scroll">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>Future</h3>
                <p className="timeline-subsidiary">New Strategic Platforms</p>
                <p>Expansion into emerging technology and infrastructure opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Home;

