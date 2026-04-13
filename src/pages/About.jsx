import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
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

  // Team members data (restored and expanded with placeholders)
  const teamMembers = [
    // Governance Level
    {
      name: "Gabriel Aloho",
      role: "Group Chairman",
      image: "https://www.gabrielaloho.com/gabriel-big.png",
      bio: "Fullstack Developer and technology leader based in Belgium. MSc Information Security & Digital Forensics. Experienced in building mobile, web, desktop, and cross-platform software products. Passionate about secure, scalable solutions and global partnerships.",
      linkedin: "https://www.linkedin.com/in/gabriel-aloho/",
      level: "Governance"
    },
    {
      name: "Oglaya Jensen",
      role: "Founding Partner & Non-Executive Director",
      image: "/img/blank-profile-picture-973460_960_720.webp",
      bio: "Founding partner of GUE GROUP LIMITED with deep experience in hospitality and textile industries. Born and raised in Amsterdam, the Netherlands, Oglaya brings a global perspective and a passion for building sustainable, people-focused organizations.",
      linkedin: "https://www.linkedin.com/in/oglaya-jensen-1a8578151/",
      level: "Governance"
    },
    {
      name: "Peter Aloho",
      role: "Group Company Secretary",
      image: "/img/blank-profile-picture-973460_960_720.webp",
      bio: "Administration and management graduate with extensive experience supporting startups and operating organizations since 2014.",
      level: "Governance"
    },
    // Executive Level
    {
      name: "Philip Dzer",
      role: "Group Managing Director (GMD)",
      image: "/Team/Philip-Dzer.png",
      bio: "Veteran engineer with over 35 years of experience spanning the Benue Ministry of Works, non-profit organizations, and multiple sectors. Brings deep technical and leadership expertise to the group.",
      level: "Executive"
    },
    {
      name: "To be appointed",
      role: "Group CFO",
      image: "/img/blank-profile-picture-973460_960_720.webp",
      bio: "Manages consolidated accounting, group tax strategy, and financial reporting",
      level: "Executive"
    },
    // Operational Level (Subsidiaries)
    {
      name: "Anongo Mkende",
      role: "Managing Director / Head of Cyber",
      image: "/Team/Anongo-Mkende.jpeg",
      bio: "ICT, Software, and Cybersecurity — GUE Cyber Limited",
      level: "Operational"
    },
    {
      name: "To be appointed",
      role: "Managing Director / Head of Mobility",
      image: "/img/blank-profile-picture-973460_960_720.webp",
      bio: "Mobility Solutions and Transport — GUE Mobility Limited",
      level: "Operational"
    },
    {
      name: "To be appointed",
      role: "Managing Director / Head of Engineering",
      image: "/img/blank-profile-picture-973460_960_720.webp",
      bio: "Technical Support and Infrastructure — GUE Engineering Limited",
      level: "Operational"
    },
    {
      name: "To be appointed",
      role: "Managing Director / Head of Realty",
      image: "/img/blank-profile-picture-973460_960_720.webp",
      bio: "Real Estate and Consultancy — GUE Realty Limited",
      level: "Operational"
    },
    {
      name: "To be appointed",
      role: "General Manager",
      image: "/img/blank-profile-picture-973460_960_720.webp",
      bio: "Industrial Infrastructure and Manufacturing Clusters — GUE Industrial Parks Ltd",
      level: "Operational"
    },
    {
      name: "To be appointed",
      role: "Managing Director / Head of Education",
      image: "/img/blank-profile-picture-973460_960_720.webp",
      bio: "Education and Workforce Development — GUE Educational Limited",
      level: "Operational"
    },
    {
      name: "To be appointed",
      role: "Managing Director / Head of Smart Agriculture",
      image: "/img/blank-profile-picture-973460_960_720.webp",
      bio: "Smart Agriculture and Agro-Industrial Platforms — GUE Smart Farming Ltd",
      level: "Operational"
    }
  ];

  return (
      <main className="about-page">
        <Navbar />
        <section className="about-section" id="who-we-are">
          <div className="about-container">
            {/* About Hero - Deck-Aligned Layout */}
            <div className={`about-hero-alt ${isVisible ? 'fade-in' : ''}`}>
              <div className="about-hero-images">
                <div className="hero-image-stack">
                  <div className="stack-image main-image">
                    <img
                      src="https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1600"
                      alt="Industrial manufacturing and engineering operations in Africa"
                    />
                  </div>
                  <div className="stack-image overlay-image">
                    <img
                      src="https://images.pexels.com/photos/3862630/pexels-photo-3862630.jpeg?auto=compress&cs=tinysrgb&w=1600"
                      alt="Digital infrastructure and technology systems in industrial setting"
                    />
                  </div>
                </div>
              </div>
              <div className="about-hero-text">
                <div className="badge-line">
                    <span className="about-badge">Our Story</span>
                </div>
                <h1 className="about-main-title">
                    Built in stages. Structured for scale.
                </h1>
                <p className="about-lead">
                    GUE GROUP LIMITED was formed from a set of specialist ventures that grew over time and were later brought together under one holding structure.
                </p>
                <p className="about-secondary">
                    GUE Cyber began in 2010 as an IT support enterprise, pivoted to cybersecurity in 2025, and transitioned from a sole proprietorship to an LLC. GUE Engineering started in 2020 as Code-Snippet Enterprise, became an LLC in 2025, and broadened into engineering services. The holding company itself was incorporated in 2024 to align ownership, governance, and growth across the group.
                </p>
                <div className="about-features">
                  <div className="feature-item">
                    <div className="feature-check">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span>2010: GUE Cyber began as an IT support enterprise</span>
                  </div>
                  <div className="feature-item">
                    <div className="feature-check">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span>2020: Code-Snippet Enterprise launched and later became GUE Engineering Limited</span>
                  </div>
                  <div className="feature-item">
                    <div className="feature-check">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span>2024: GUE GROUP LIMITED was incorporated as the holding company</span>
                  </div>
                </div>
                <div className="cta-actions">
                  <Link to="/sectors" className="cta-primary">
                    Explore Our Sectors
                  </Link>
                  <Link to="/investor-relations" className="cta-secondary">
                    View Group Structure
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

        {/* Our Story */}
        <div className="values-section animate-on-scroll">
          <div className="values-header">
            <span className="section-badge">How We Came Together</span>
            <h2 className="section-heading">From specialist enterprises to a holding company</h2>
          </div>

          <div className="values-grid">
            <div className="value-box">
              <div className="value-number">01</div>
              <div className="value-info">
                <h3>2010 - GUE Cyber Limited</h3>
                <p>Started life as an IT support enterprise, then pivoted into cybersecurity in 2025 and moved into LLC status as the business matured.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">02</div>
              <div className="value-info">
                <h3>2020 - GUE Engineering Limited</h3>
                <p>Began as Code-Snippet Enterprise, a software engineering venture, then evolved into a broader engineering platform and became an LLC in 2025.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">03</div>
              <div className="value-info">
                <h3>2024 - GUE GROUP LIMITED</h3>
                <p>Incorporated as the holding company to coordinate governance, capital, and majority ownership across GUE Cyber, GUE Realty, GUE Engineering, and the other platforms as they were added.</p>
              </div>
            </div>
          </div>
        </div>

        <div id="mission" className="values-section animate-on-scroll">
          <div className="values-header">
            <span className="section-badge">What The Holding Company Does</span>
            <h2 className="section-heading">A structure built to support specialist subsidiaries</h2>
          </div>
          <div className="values-grid">
            <div className="value-box">
              <div className="value-number">01</div>
              <div className="value-info">
                <h3>Governance</h3>
                <p>The group sets direction, oversees capital allocation, and maintains a shared standard for discipline across the portfolio.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">02</div>
              <div className="value-info">
                <h3>Portfolio Building</h3>
                <p>Each subsidiary keeps its specialist focus while benefiting from group ownership, shared strategy, and common oversight.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">03</div>
              <div className="value-info">
                <h3>Long-Term Scale</h3>
                <p>The model is designed to absorb new opportunities, strengthen operating businesses, and build durable value over time.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Management Structure Section */}
        <div id="leadership" className="team-section animate-on-scroll">
          <div className="team-header">
            <span className="section-badge">Management & Governance</span>
            <h2 className="section-heading">Group Board, Executives & Subsidiary Leads</h2>
          </div>

          {/* Governance Level */}
          <h3>Governance Level (Group Board)</h3>
          <div className="team-grid">
            {teamMembers.filter(m => m.level === "Governance").map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p>{member.bio}</p>
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="linkedin-icon" title="LinkedIn">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign: 'middle'}}>
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.841-1.563 3.039 0 3.6 2.002 3.6 4.604v5.592z"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Executive Level */}
          <h3>Executive Level (Group HQ)</h3>
          <div className="team-grid">
            {teamMembers.filter(m => m.level === "Executive").map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p>{member.bio}</p>
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="linkedin-icon" title="LinkedIn">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign: 'middle'}}>
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.841-1.563 3.039 0 3.6 2.002 3.6 4.604v5.592z"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Operational Level */}
          <h3>Operational Level (Subsidiaries)</h3>
          <div className="team-grid">
            {teamMembers.filter(m => m.level === "Operational").map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p>{member.bio}</p>
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="linkedin-icon" title="LinkedIn">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign: 'middle'}}>
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm15.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.841-1.563 3.039 0 3.6 2.002 3.6 4.604v5.592z"/>
                      </svg>
                    </a>
                  )}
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
              <img
                src="https://images.pexels.com/photos/4442490/pexels-photo-4442490.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="African construction professional at work on a development site"
              />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="about-cta animate-on-scroll">
          <div className="cta-inner">
            <h2>Ready to partner with <span className="highlight">GUE GROUP LIMITED?</span></h2>
            <p>
              Whether you need cybersecurity expertise, engineering solutions, or sustainable real estate development,
              our portfolio companies are ready to deliver exceptional results.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="cta-primary">
                Contact Us Today
              </Link>
              <Link to="/sectors" className="cta-secondary">
                View All Sectors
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

export default About;

