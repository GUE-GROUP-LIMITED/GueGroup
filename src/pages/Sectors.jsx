import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';
import '../css/subsidiaries.css';
import '../css/platforms.css';

const sectorItems = [
  {
    title: 'Technology',
    subtitle: 'Digital Systems and Cyber Infrastructure',
    image: '/img/img%20(3).jpg',
    imageAlt: 'Digital systems team working in a corporate office environment',
    summary: 'We design secure digital foundations with AI systems, cybersecurity, cloud engineering, and enterprise IT support.',
    services: [
      'Artificial Intelligence Systems',
      'Cybersecurity Solutions',
      'Cloud and DevOps Engineering',
      'Enterprise IT Consulting'
    ],
    subsidiarySlug: 'gue-cyber',
    companyLabel: 'Gue Cyber Limited'
  },
  {
    title: 'Mobility',
    subtitle: 'Fleet, Transport and Smart Movement',
    image: '/img/img%20(2).jpg',
    imageAlt: 'Office-based operations team supporting mobility and logistics planning',
    summary: 'We develop mobility solutions that improve fleet efficiency, transport operations, and movement of goods and people.',
    services: [
      'Fleet Management',
      'Vehicle Refurbishment',
      'Commercial Transport Solutions',
      'Smart Mobility Systems'
    ],
    subsidiarySlug: 'gue-mobility',
    companyLabel: 'Gue Mobility Limited'
  },
  {
    title: 'Engineering',
    subtitle: 'Technical Services and Industrial Execution',
    image: '/img/img%20(1).jpg',
    imageAlt: 'Engineering team assembling and testing technical components',
    summary: 'We deliver engineering services that support infrastructure delivery, technical procurement, and industrial reliability.',
    services: [
      'Industrial Engineering Services',
      'Process Optimization',
      'Plant Setup Support',
      'Technical Procurement'
    ],
    subsidiarySlug: 'gue-engineering',
    companyLabel: 'Gue Engineering Limited'
  },
  {
    title: 'Real Estate',
    subtitle: 'Land Development and Built Assets',
    image: '/img/hero.png',
    imageAlt: 'Gue Group Limited head office representing infrastructure and property oversight',
    summary: 'We create value through industrial real estate, property development, and logistics-ready land strategies.',
    services: [
      'Industrial Real Estate Development',
      'Property Asset Management',
      'Strategic Land Development',
      'Commercial Infrastructure'
    ],
    subsidiarySlug: 'gue-realty',
    companyLabel: 'Gue Realty Limited'
  },
  {
    title: 'Manufacturing',
    subtitle: 'Production Systems and Industrial Output',
    image: '/img/img%20(5).jpg',
    imageAlt: 'Group leadership and planning environment supporting industrial development',
    summary: 'We support manufacturing with production systems, fabrication capability, and industrial supply chain support.',
    services: [
      'Production Systems',
      'Equipment Fabrication',
      'Industrial Supply',
      'Manufacturing Support'
    ],
    subsidiarySlug: 'gue-industrial-parks',
    websiteUrl: 'https://www.gueindustries.com/',
    companyLabel: 'Gue Industrial Parks Ltd'
  },
  {
    title: 'Education',
    subtitle: 'Workforce Development and Technical Training',
    image: '/img/img%20(4).jpg',
    imageAlt: 'Learning and technical training in a collaborative workspace',
    summary: 'We build education pathways that strengthen technical skills, digital literacy, and long-term workforce readiness.',
    services: [
      'Technical Training',
      'Workforce Upskilling',
      'STEM Education Initiatives',
      'Capacity Development'
    ],
    subsidiarySlug: 'gue-educational',
    companyLabel: 'Gue Educational Limited'
  },
  {
    title: 'Smart Agriculture',
    subtitle: 'Agro-Industrial Value Chains',
    image: '/img/img%20(1).jpg',
    imageAlt: 'Hands-on innovation and prototyping that supports smart farming development',
    summary: 'We operate integrated farming systems across poultry, goat and cattle rearing, fish farming, and agricultural input supply.',
    services: [
      'Poultry Production (Chicken)',
      'Goat and Cattle Farming',
      'Fish Farming and Aquaculture',
      'Agricultural Inputs Supply'
    ],
    subsidiarySlug: 'gue-smart-farming',
    companyLabel: 'Gue Smart Farming Ltd'
  }
];

const Sectors = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const heroImages = [
    '/img/img%20(3).jpg',
    '/img/img%20(1).jpg',
    '/img/hero.png',
    '/img/img%20(4).jpg'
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
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="subsidiaries-page">
      <Navbar />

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
            <span className="subs-badge">Holding Company Portfolio</span>
            <h1>Our <span className="highlight">Sectors</span></h1>
            <p className="subs-hero-desc">
              These sectors are the operating platforms inside Gue Group's holding-company structure.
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
              The sectors below show how Gue Group Limited creates value through focused operating
              capabilities. Our legal subsidiaries are listed separately on the Subsidiaries page.
            </p>
          </div>

          <div className="sectors-grid">
            {sectorItems.map((sector) => {
              const company = companies.find((entry) => entry.slug === sector.subsidiarySlug) || companies[0];

              return (
                <article key={sector.title} className="sector-card sector-company animate-on-scroll">
                  <div className="sector-image">
                    <img src={sector.image} alt={sector.imageAlt} />
                    <div className="sector-image-overlay"></div>
                  </div>
                  <div className="sector-content">
                    <h2>{sector.title}</h2>
                    <p className="sector-tagline">{sector.subtitle}</p>
                    <p className="sector-summary">{sector.summary}</p>
                    <ul className="sector-services">
                      {sector.services.map((service) => (
                        <li key={service}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {service}
                        </li>
                      ))}
                    </ul>
                    <a href={sector.websiteUrl || company.url} target="_blank" rel="noopener noreferrer" className="sector-cta">
                      Visit {sector.companyLabel}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="page-cta sectors-cta animate-on-scroll">
            <div className="page-cta-inner">
              <h3>Need the legal structure behind our work?</h3>
              <p>
                Visit the subsidiary websites in the footer to explore each company directly.
              </p>
              <div className="cta-buttons">
                <Link to="/contact" className="cta-primary">Contact Us</Link>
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

export default Sectors;
