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
    image: 'https://images.pexels.com/photos/1181233/pexels-photo-1181233.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Black women collaborating on computers in a modern technology workspace',
    summary: 'We design secure digital foundations with AI systems, cybersecurity, cloud engineering, and enterprise IT support.',
    services: [
      'Artificial Intelligence Systems',
      'Cybersecurity Solutions',
      'Cloud and DevOps Engineering',
      'Enterprise IT Consulting'
    ],
    subsidiarySlug: 'gue-cyber',
    companyLabel: 'GUE Cyber Limited'
  },
  {
    title: 'Mobility',
    subtitle: 'Fleet, Transport and Smart Movement',
    image: 'https://images.pexels.com/photos/12555012/pexels-photo-12555012.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'African auto mechanics in a Nigerian workshop repairing a vehicle engine',
    summary: 'We develop mobility solutions that improve fleet efficiency, transport operations, and movement of goods and people.',
    services: [
      'Fleet Management',
      'Vehicle Refurbishment',
      'Commercial Transport Solutions',
      'Smart Mobility Systems'
    ],
    subsidiarySlug: 'gue-mobility',
    companyLabel: 'GUE Mobility Limited'
  },
  {
    title: 'Engineering',
    subtitle: 'Technical Services and Industrial Execution',
    image: 'https://images.pexels.com/photos/34831719/pexels-photo-34831719.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Civil construction crew in Jimeta, Nigeria preparing reinforced concrete columns on site',
    summary: 'We deliver engineering services that support infrastructure delivery, technical procurement, and industrial reliability.',
    services: [
      'Industrial Engineering Services',
      'Process Optimization',
      'Plant Setup Support',
      'Technical Procurement'
    ],
    subsidiarySlug: 'gue-engineering',
    companyLabel: 'GUE Engineering Limited'
  },
  {
    title: 'Real Estate',
    subtitle: 'Land Development and Built Assets',
    image: 'https://images.pexels.com/photos/33952949/pexels-photo-33952949.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Aerial view of Nouakchott, Mauritania showing urban real estate and city development',
    summary: 'We create value through industrial real estate, property development, and logistics-ready land strategies.',
    services: [
      'Industrial Real Estate Development',
      'Property Asset Management',
      'Strategic Land Development',
      'Commercial Infrastructure'
    ],
    subsidiarySlug: 'gue-realty',
    companyLabel: 'GUE Realty Limited'
  },
  {
    title: 'Manufacturing',
    subtitle: 'Production Systems and Industrial Output',
    image: 'https://images.pexels.com/photos/11515346/pexels-photo-11515346.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Non-branded factory production line for hygiene paper goods such as toilet tissue',
    summary: 'We support manufacturing with production systems, fabrication capability, and industrial supply chain support.',
    services: [
      'Production Systems',
      'Equipment Fabrication',
      'Industrial Supply',
      'Manufacturing Support'
    ],
    subsidiarySlug: 'gue-industrial-parks',
    websiteUrl: 'https://www.gueindustries.com/',
    companyLabel: 'GUE Industrial Parks Ltd'
  },
  {
    title: 'Education',
    subtitle: 'Workforce Development and Technical Training',
    image: 'https://images.pexels.com/photos/20853659/pexels-photo-20853659.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Group technical workshop session in Uganda focused on practical workforce skills',
    summary: 'We build education pathways that strengthen technical skills, digital literacy, and long-term workforce readiness.',
    services: [
      'Technical Training',
      'Workforce Upskilling',
      'STEM Education Initiatives',
      'Capacity Development'
    ],
    subsidiarySlug: 'gue-educational',
    companyLabel: 'GUE Educational Limited'
  },
  {
    title: 'Smart Agriculture',
    subtitle: 'Agro-Industrial Value Chains',
    image: 'https://images.pexels.com/photos/12995535/pexels-photo-12995535.jpeg?auto=compress&cs=tinysrgb&w=1600',
    imageAlt: 'Modern mechanized broiler and layer chicken farm with automated feeding lines',
    summary: 'We operate integrated farming systems across poultry, goat and cattle rearing, fish farming, and agricultural input supply.',
    services: [
      'Poultry Production (Chicken)',
      'Goat and Cattle Farming',
      'Fish Farming and Aquaculture',
      'Agricultural Inputs Supply'
    ],
    subsidiarySlug: 'gue-smart-farming',
    companyLabel: 'GUE Smart Farming Ltd'
  }
];

const Sectors = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const heroImages = [
    'https://images.pexels.com/photos/3862630/pexels-photo-3862630.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=1600'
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
            <span className="subs-badge">What We Do</span>
            <h1>Our <span className="highlight">Sectors</span></h1>
            <p className="subs-hero-desc">
              These are the sectors we operate in across technology, mobility, engineering,
              real estate, manufacturing, education, and smart agriculture.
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
              The sectors below show how GUE GROUP LIMITED creates value through focused operating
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
