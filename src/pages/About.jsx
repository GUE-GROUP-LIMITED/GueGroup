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

  // Team members data
  const teamMembers = [
    {
      name: "Philip Dzer",
      role: "Group Managing Director",
      image: "/Team/Philip-Dzer.png",
      bio: "Strategic leader guiding the group's vision and driving sustainable growth across all businesses."
    },

    {
      name: "Anongo Mkende",
      role: "General/Operations Manager",
      image: "/Team/Anongo-Mkende.jpeg",
      bio: "Experienced operations leader driving efficiency and excellence across all businesses."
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
    <main className="about-page">
      <Navbar />
      <section className="about-section" id="who-we-are">
      <div className="about-container">

        {/* About Hero - Reversed Layout */}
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
              <span className="about-badge">About Us</span>
            </div>
            <h1 className="about-main-title">
              Building Africa's future through <br /><span className="highlight">technology and industry.</span>
            </h1>
            <p className="about-lead">
              GUE Group is a technology, engineering, and infrastructure group operating across Africa
              and serving global markets through specialist businesses.
            </p>
            <p className="about-secondary">
              Our operating companies deliver digital systems, industrial engineering, and infrastructure
              capabilities while we build long-term platforms in mobility, manufacturing, energy, and
              industrial park development.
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
        <div id="mission" className="values-section animate-on-scroll">
          <div className="values-header">
            <span className="section-badge">Our Mission & Vision</span>
            <h2 className="section-heading">Nurturing a long-term industrial vision</h2>
          </div>

          <div className="values-grid">
            <div className="value-box">
              <div className="value-number">01</div>
              <div className="value-info">
                <h3>Mission</h3>
                <p>To provide technology, engineering, and infrastructure solutions that meet practical development needs and improve quality of life.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">02</div>
              <div className="value-info">
                <h3>Vision</h3>
                <p>To build a world-class African group recognized for industrial capability, digital innovation, and long-term stakeholder value.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">03</div>
              <div className="value-info">
                <h3>Operating Strategy</h3>
                <p>Scale through focused businesses, integrated execution, and responsible governance across all sectors where we operate.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="values-section animate-on-scroll">
          <div className="values-header">
            <span className="section-badge">History & Strategy</span>
            <h2 className="section-heading">In pursuit of self-reliance and scale</h2>
          </div>
          <div className="values-grid">
            <div className="value-box">
              <div className="value-number">01</div>
              <div className="value-info">
                <h3>Foundational Growth</h3>
                <p>We began by building specialist capabilities in digital systems, engineering operations, and infrastructure development.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">02</div>
              <div className="value-info">
                <h3>Strategic Integration</h3>
                <p>Our group model integrates business units to deliver complex, multi-disciplinary solutions with execution speed.</p>
              </div>
            </div>
            <div className="value-box">
              <div className="value-number">03</div>
              <div className="value-info">
                <h3>Expansion Agenda</h3>
                <p>We are scaling into mobility, manufacturing, energy, and industrial park platforms to strengthen long-term industrial capacity.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div id="leadership" className="team-section animate-on-scroll">
          <div className="team-header">
            <span className="section-badge">Executive Leadership</span>
            <h2 className="section-heading">Meet the executive leadership team</h2>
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
            <h2>Ready to partner with <span className="highlight">GUE Group?</span></h2>
            <p>
              Whether you need cybersecurity expertise, engineering solutions, or sustainable real estate development,
              our portfolio companies are ready to deliver exceptional results.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="cta-primary">
                Contact Us Today
              </Link>
              <Link to="/businesses" className="cta-secondary">
                View All Businesses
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
