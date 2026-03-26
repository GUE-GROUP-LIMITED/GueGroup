import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';
import '../css/subsidiaries.css';
import '../css/platforms.css';

const sectors = [
  {
    id: 'cyber',
    heading: 'GUE Cyber',
    summary: 'IT, Cybersecurity, and Printing — delivering secure, intelligent digital infrastructure and managed services.',
    services: [
      'Artificial Intelligence Systems',
      'Cybersecurity Solutions',
      'DevOps and Cloud Engineering',
      'Enterprise IT Consulting',
      'Technical Training and Capacity Development',
      'Printing & CBT Services'
    ]
  },
  {
    id: 'mobility',
    heading: 'GUE Mobility',
    summary: 'Vehicles, EVs, and Fleet — vehicle refurbishment, resale, and future electric mobility platforms.',
    services: [
      'Automotive Engineering',
      'Vehicle Refurbishment and Upgrading',
      'Fleet Management',
      'Mobility and Transport Solutions'
    ]
  },
  {
    id: 'engineering',
    heading: 'GUE Engineering & Manufacturing',
    summary: 'Engineering, manufacturing, and industrial services for Africa’s value chains.',
    services: [
      'Industrial Engineering Services',
      'Manufacturing Operations',
      'Process Engineering and Optimization',
      'Plant Setup and Technical Support',
      'Industrial Supply and Distribution'
    ]
  },
  {
    id: 'realty',
    heading: 'GUE Realty',
    summary: 'Housing & Industrial Parks — development, management, and strategic asset growth.',
    services: [
      'Industrial Real Estate Development',
      'Property Investment and Asset Management',
      'Logistics and Commercial Infrastructure',
      'Strategic Land Development for Industry',
      'Affordable Housing Projects'
    ]
  },
  {
    id: 'education',
    heading: 'GUE Education',
    summary: 'Workforce development and technical training for Africa’s next generation.',
    services: [
      'Technical Training',
      'Capacity Development',
      'Workforce Upskilling',
      'STEM Education Initiatives'
    ]
  }
];

const capabilities = [
  {
    title: 'Artificial Intelligence Systems',
    description: 'Advanced AI and machine learning solutions for enterprise automation and decision support.'
  },
  {
    title: 'Enterprise Technology Infrastructure',
    description: 'Secure, scalable cloud and infrastructure solutions for digital transformation.'
  },
  {
    title: 'Automotive Engineering',
    description: 'Vehicle design, refurbishment, and engineering solutions for mobility.'
  },
  {
    title: 'Industrial Manufacturing',
    description: 'Production systems, equipment fabrication, and manufacturing support.'
  },
  {
    title: 'Engineering Procurement',
    description: 'Technical procurement services and equipment supply for industrial operations.'
  },
  {
    title: 'Infrastructure Development',
    description: 'Industrial real estate, parks, and logistics infrastructure solutions.'
  }
];

const Businesses = () => {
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
            <h1>Our <span className="highlight">Businesses</span></h1>
            <p className="subs-hero-desc">
              GUE Group is a technology, engineering, and infrastructure holding company with
              focused operating businesses across digital systems, engineering and mobility,
              real estate, and industrial manufacturing.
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
              Through our operating businesses, GUE Group delivers integrated solutions
              across four core sectors — combining digital capability, engineering execution,
              infrastructure development, and industrial production.
            </p>
          </div>

          <div className="sectors-grid">
            {companies.map((company, index) => (
              <article key={index} className={`sector-card sector-company animate-on-scroll`}>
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

          <div className="platforms-intro animate-on-scroll">
            <h2>Future Strategic Platforms</h2>
            <p>
              Alongside our current business sectors, GUE Group is building long-term platforms
              in mobility, manufacturing, energy, and industrial infrastructure.
            </p>
          </div>

          <div className="platforms-grid">
            <article className="platform-card animate-on-scroll">
              <div className="platform-icon mobility">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M2 7H22V13C22 16.3137 20.9483 19 18 19M2 7L4 19C4 20.1046 4.89543 21 6 21H18M2 7L6 2H18L22 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Mobility</h3>
              <p className="platform-subtitle">Transportation and Fleet Solutions</p>
              <ul className="platform-services">
                <li>Fleet management platforms</li>
                <li>Vehicle refurbishment programs</li>
                <li>Commercial transport solutions</li>
                <li>Smart mobility systems</li>
              </ul>
              <p className="platform-desc">
                Development of mobility systems and transport solutions that enhance logistics,
                commercial operations, and public transportation across Africa.
              </p>
            </article>

            <article className="platform-card animate-on-scroll">
              <div className="platform-icon manufacturing">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M3 12H21M3 9H21M3 15H21M6 5H18C19.1046 5 20 5.89543 20 7V17C20 18.1046 19.1046 19 18 19H6C4.89543 19 4 18.1046 4 17V7C4 5.89543 4.89543 5 6 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Manufacturing</h3>
              <p className="platform-subtitle">Industrial Production</p>
              <ul className="platform-services">
                <li>Vehicle assembly</li>
                <li>Industrial equipment fabrication</li>
                <li>Mechanical and industrial manufacturing</li>
                <li>Engineering production systems</li>
              </ul>
              <p className="platform-desc">
                Development of manufacturing capabilities to support local industrial production,
                vehicle assembly, and engineering fabrication across the region.
              </p>
            </article>

            <article className="platform-card animate-on-scroll">
              <div className="platform-icon energy">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Energy</h3>
              <p className="platform-subtitle">Energy Technologies</p>
              <ul className="platform-services">
                <li>Electric mobility infrastructure</li>
                <li>Battery systems</li>
                <li>Clean energy technology platforms</li>
              </ul>
              <p className="platform-desc">
                Future development of energy technologies including electric mobility infrastructure,
                battery systems, and clean energy platforms.
              </p>
            </article>

            <article className="platform-card animate-on-scroll">
              <div className="platform-icon industrial">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M3 21H21M5 21V5L9 2L13 5V21M13 21H19V8L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>GUE Industrial Park</h3>
              <p className="platform-subtitle">Infrastructure Development</p>
              <ul className="platform-services">
                <li>Industrial parks</li>
                <li>Manufacturing clusters</li>
                <li>Logistics hubs</li>
                <li>Production and warehousing facilities</li>
              </ul>
              <p className="platform-desc">
                Development of industrial infrastructure including parks, manufacturing clusters,
                and logistics hubs to support regional manufacturing and commerce.
              </p>
            </article>
          </div>

          <div className="platform-capabilities-intro animate-on-scroll">
            <h2>Core Capabilities</h2>
            <p>
              GUE Group combines digital technology, engineering execution, and infrastructure delivery
              to build integrated solutions for industrial growth.
            </p>
          </div>

          <div className="platform-capabilities-grid">
            {capabilities.map((capability, idx) => (
              <article key={idx} className="platform-capability-card animate-on-scroll">
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            ))}
          </div>

          <div className="platform-projects-intro animate-on-scroll">
            <h2>Completed and Ongoing Projects</h2>
            <p>
              Alongside platform development, GUE Group delivers active engineering, technology,
              and infrastructure projects that create measurable outcomes for clients and partners.
            </p>
          </div>

          <div className="platform-projects-categories">
            <div className="platform-category-section animate-on-scroll">
              <h3>Engineering Projects</h3>
              <div className="platform-project-list">
                <div className="platform-project-item">
                  <h4>Industrial Systems Integration</h4>
                  <p>Automation and technical solutions for manufacturing operations across multiple facilities.</p>
                </div>
                <div className="platform-project-item">
                  <h4>Vehicle Refurbishment Programs</h4>
                  <p>Fleet modernization and technical upgrade initiatives for commercial transport.</p>
                </div>
              </div>
            </div>

            <div className="platform-category-section animate-on-scroll">
              <h3>Technology Deployments</h3>
              <div className="platform-project-list">
                <div className="platform-project-item">
                  <h4>Enterprise Digital Transformation</h4>
                  <p>Cloud infrastructure, cybersecurity, and IT modernization implementations.</p>
                </div>
                <div className="platform-project-item">
                  <h4>Enterprise AI Integration</h4>
                  <p>Artificial intelligence systems and machine learning solutions for operations.</p>
                </div>
              </div>
            </div>

            <div className="platform-category-section animate-on-scroll">
              <h3>Infrastructure Development</h3>
              <div className="platform-project-list">
                <div className="platform-project-item">
                  <h4>Industrial Real Estate Development</h4>
                  <p>Strategic property development and industrial park initiatives.</p>
                </div>
                <div className="platform-project-item">
                  <h4>Logistics Infrastructure</h4>
                  <p>Commercial infrastructure and warehousing facility development.</p>
                </div>
              </div>
            </div>
          </div>



          <div className="page-cta animate-on-scroll">
            <div className="page-cta-inner">
              <h3>Ready to work with our <span className="highlight">businesses?</span></h3>
              <p>
                Connect with GUE Group to find the right business for your specific needs.
              </p>
              <div className="cta-buttons">
                <Link to="/contact" className="cta-primary">Contact GUE Group</Link>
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

export default Businesses;
