import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import companies from '../data/companies';
import '../css/about.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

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

  // Team members data
  const teamMembers = [
    {
      name: "Philip Dzer",
      role: "Group Managing Director",
      image: "/Team/Philip-Dzer.png",
      bio: "Strategic leader guiding the group's vision and driving sustainable growth across all subsidiaries."
    },

    {
      name: "Anongo Mkende",
      role: "General/Operations Manager",
      image: "/Team/Anongo-Mkende.jpeg",
      bio: "Experienced operations leader driving efficiency and excellence across all subsidiaries."
    },

    {
      name: "Priscilla Msuega",
      role: "Human Resources",
      image: "/Team/Priscilla-Msuega.jpeg",
      bio: "Dedicated HR professional fostering talent development and organizational culture."
    },
    {
      name: "Ernest Msugh Chia",
      role: "Full Stack Developer",
      image: "/Team/Ernest Msugh Chia.png",
      bio: "Skilled developer building robust applications and digital solutions across the stack."
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* About Hero - Reversed Layout */}
        <div className={`about-hero-alt ${isVisible ? 'fade-in' : ''}`}>
          <div className="about-hero-images">
            <div className="hero-image-stack">
              <div className="stack-image main-image">
                <img src="/img/img (3).jpg" alt="GUE Group team" />
              </div>
              <div className="stack-image overlay-image">
                <img src="/img/img (2).jpg" alt="Business strategy" />
                <div className="floating-stat">
                  <span className="stat-num">15+</span>
                  <span className="stat-txt">Years Combined Experience</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-hero-text">
            <div className="badge-line">
              <span className="about-badge">About GUE Group</span>
            </div>
            <h1 className="about-main-title">
              Building the future through <br /><span className="highlight">strategic vision.</span>
            </h1>
            <p className="about-lead">
              A diversified holdings company strategically managing specialist subsidiaries across cybersecurity,
              engineering, and sustainable real estate development.
            </p>
            <p className="about-secondary">
              Our portfolio companies deliver innovative solutions that drive growth and create lasting value
              across Africa and beyond. With a commitment to excellence and ESG principles, we're shaping
              industries for a sustainable future.
            </p>
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-check">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span>ESG Compliant Operations</span>
              </div>
              <div className="feature-item">
                <div className="feature-check">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span>Multi-Sector Expertise</span>
              </div>
              <div className="feature-item">
                <div className="feature-check">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span>Innovation-Driven Growth</span>
              </div>
            </div>
          </div>
        </div>

        {/* Value Propositions - Horizontal Cards */}
        <div className="values-section animate-on-scroll">
          <div className="values-header">
            <span className="section-badge">Our Approach</span>
            <h2 className="section-heading">What sets us apart</h2>
          </div>

          <div className="values-grid">
            <div className="value-box">
              <div className="value-number">01</div>
              <div className="value-info">
                <h3>Specialized Excellence</h3>
                <p>Each subsidiary focuses on their core competencies, ensuring deep expertise and market leadership in their respective sectors.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">02</div>
              <div className="value-info">
                <h3>Integrated Solutions</h3>
                <p>Cross-subsidiary collaboration enables comprehensive solutions for complex challenges that require multi-disciplinary expertise.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">03</div>
              <div className="value-info">
                <h3>Sustainable Impact</h3>
                <p>Environmental, Social, and Governance principles guide all our investment and operational decisions for lasting positive impact.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Companies - Modern Cards */}
        <div className="portfolio-section animate-on-scroll">
          <div className="portfolio-header">
            <span className="section-badge">Our Portfolio</span>
            <h2 className="section-heading">Specialized subsidiaries</h2>
            <p className="section-subtitle">Three focused companies delivering excellence across high-growth sectors</p>
          </div>

          <div className="portfolio-cards">
            {companies.map((company, index) => (
              <div key={company.slug} className="portfolio-item" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="portfolio-item-header">
                  <div className={`company-badge ${company.slug}`}>
                    {company.slug === 'gue-cyber' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" />
                        <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    {company.slug === 'gue-engineering' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                        <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    )}
                    {company.slug === 'gue-realty' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M3 21H21M5 21V7L13 3V21M13 21H19V11L13 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className="company-year">{company.slug === 'gue-realty' ? 'Est. 2025' : 'Est. 2010'}</span>
                </div>

                <h3 className="company-title">{company.name}</h3>
                <p className="company-tagline-text">{company.tagline}</p>
                <p className="company-desc">{company.description}</p>

                <div className="company-services-list">
                  {company.services.slice(0, 3).map((service, idx) => (
                    <span key={idx} className="service-pill">{service}</span>
                  ))}
                </div>

                <div className="company-metrics">
                  {company.keyStats.slice(0, 2).map((stat, idx) => (
                    <div key={idx} className="metric">
                      <span className="metric-num">{stat.value}</span>
                      <span className="metric-txt">{stat.label}</span>
                    </div>
                  ))}
                </div>

                <a href={company.url} target="_blank" rel="noopener noreferrer" className="portfolio-link">
                  Explore Website
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div className="stats-bar animate-on-scroll">
          <div className="stat-box">
            <span className="stat-big">15+</span>
            <span className="stat-label">Projects Delivered</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-box">
            <span className="stat-big">50+</span>
            <span className="stat-label">Satisfied Clients</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-box">
            <span className="stat-big">3</span>
            <span className="stat-label">Portfolio Companies</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-box">
            <span className="stat-big">ESG</span>
            <span className="stat-label">Compliant</span>
          </div>
        </div>

        {/* Team Section */}
        <div className="team-section animate-on-scroll">
          <div className="team-header">
            <span className="section-badge">Our Team</span>
            <h2 className="section-heading">Meet the leadership</h2>
            <p className="section-subtitle">Experienced professionals driving innovation and excellence</p>
          </div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                  <div className="team-overlay">
                    <div className="team-socials">
                      <a href="#" aria-label="LinkedIn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </a>
                      <a href="#" aria-label="Twitter">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ESG Section - Side by Side */}
        <div className="esg-section animate-on-scroll">
          <div className="esg-text-content">
            <span className="section-badge dark">Sustainability</span>
            <h2 className="esg-title">Our commitment to responsible growth</h2>
            <p className="esg-description">
              Environmental, Social, and Governance principles are embedded in everything we do.
              From sustainable development projects to secure digital transformation initiatives.
            </p>

            <div className="esg-grid">
              <div className="esg-item environmental">
                <div className="esg-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 22C12 22 4 16 4 10C4 6 7 2 12 2C17 2 20 6 20 10C20 16 12 22 12 22Z" stroke="currentColor" strokeWidth="2" />
                    <path d="M12 12V22M12 12C10 12 8 10 8 8C8 6 10 6 12 8C14 6 16 6 16 8C16 10 14 12 12 12Z" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <h4>Environmental</h4>
                  <p>Green technology and sustainable practices</p>
                </div>
              </div>

              <div className="esg-item social">
                <div className="esg-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M17 21V19C17 16.79 15.21 15 13 15H5C2.79 15 1 16.79 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
                    <path d="M23 21V19C23 17.14 21.73 15.57 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M16 3.13C17.73 3.57 19 5.14 19 7C19 8.86 17.73 10.43 16 10.87" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h4>Social</h4>
                  <p>Community development and training</p>
                </div>
              </div>

              <div className="esg-item governance">
                <div className="esg-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M9 11L12 14L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M21 12V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h4>Governance</h4>
                  <p>Transparent and ethical practices</p>
                </div>
              </div>
            </div>
          </div>

          <div className="esg-visual">
            <div className="esg-image-container">
              <img src="/img/img (1).jpg" alt="Sustainability practices" />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="about-cta animate-on-scroll">
          <div className="cta-inner">
            <h2>Ready to partner with <span className="highlight">GUE Group?</span></h2>
            <p>
              Whether you need cybersecurity expertise, engineering solutions, or sustainable real estate development,
              our portfolio companies are ready to deliver exceptional results.
            </p>
            <div className="cta-actions">
              <a href="#contact" className="cta-primary">
                Contact Us Today
              </a>
              <Link to="/subsidiaries" className="cta-secondary">
                View All Subsidiaries
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
