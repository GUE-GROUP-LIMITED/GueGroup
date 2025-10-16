import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/services.css';

const Services = () => {
  useEffect(() => {
    // Scroll animation observer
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

    // Observe all service cards
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => observer.observe(card));

    // Observe header
    const header = document.querySelector('.services-header');
    if (header) observer.observe(header);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="services-main">
      <header>
        <Navbar />
      </header>
      <section className="services-section" id="services">
        <div className="services-container">
          {/* Header */}
          <div className="services-header">
            <h2 className="services-title">Our Comprehensive Services</h2>
            <p className="services-subtitle">
              From cybersecurity solutions to educational technology, we provide
              a full range of IT services to meet your business and educational needs.
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className="services-grid">
            {/* Card 1 - Industries and Education */}
            <div className="service-card service-card-standard">
              <div className="service-card-header">
                <h3 className="service-card-title">Industries and Education</h3>
                <p className="service-card-description">
                  Through our subsidiary company Aliwe and Gyuve Ado Limited, we provide industry-focused technology services tailored for
                  enterprise verticals — manufacturing, logistics, energy and public sector solutions.
                </p>
              </div>

              <div className="service-card-body">
                <p className="service-info">
                  We also deliver educational technology and higher-education solutions: competency-based learning platforms, CBT support,
                  and training programs to uplift institutions and learners.
                </p>

                <div className="service-features">
                  <h4 className="feature-heading">Approach</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Client-Focused Solutions: tailored to enterprise needs</li>
                    <li><i className="bi bi-check-circle"></i> Modern Technology: practical, maintainable platforms</li>
                  </ul>

                  <h4 className="feature-heading">Technologies</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Web Development: React, Node.js</li>
                    <li><i className="bi bi-check-circle"></i> Database Systems: MySQL, PostgreSQL</li>
                  </ul>

                  <h4 className="feature-heading">Core Offerings</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Educational Technology Centers — development and management of JAMB, NECO, and WAEC CBT centers</li>
                  </ul>
                </div>
              </div>

              <a href="/#contact" className="service-card-button">
                Get Started
              </a>
            </div>

            {/* Card 2 - Engineering */}
            <div className="service-card service-card-standard">
              <div className="service-card-header">
                <h3 className="service-card-title">Engineering</h3>
                <p className="service-card-description">
                  Through our company GUE Engineering Limited, we provide engineering solutions including systems design, infrastructure
                  build, automation and integrations to support scalable operations.
                </p>
              </div>

              <div className="service-card-body">
                <h4 className="feature-heading">IT Training Programs</h4>
                <p className="service-info">
                  Professional IT training courses for individuals and organizations. Build your technical skills with hands-on
                  learning from industry experts.
                </p>

                <h4 className="feature-heading">Database Solutions</h4>
                <p className="service-info">Data management and database optimization services</p>

                <h4 className="feature-heading">Technical Support</h4>
                <p className="service-info">Ongoing IT support and maintenance services</p>

                <div className="service-features">
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Computer Basics & Digital Literacy</li>
                    <li><i className="bi bi-check-circle"></i> Programming & Software Development (C#, .NET, Python, JavaScript)</li>
                    <li><i className="bi bi-check-circle"></i> Web Development (ASP.NET, React, Angular)</li>
                    <li><i className="bi bi-check-circle"></i> Network Administration</li>
                    <li><i className="bi bi-check-circle"></i> Database Management (SQL Server, MySQL, MongoDB)</li>
                    <li><i className="bi bi-check-circle"></i> Cybersecurity Fundamentals</li>
                  </ul>

                  <h4 className="feature-heading">Core Offerings</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Software Development — custom applications and enterprise solutions</li>
                    <li><i className="bi bi-check-circle"></i> Web Design — modern, responsive websites and institutional portals</li>
                    <li><i className="bi bi-check-circle"></i> Intranet Development — secure internal networks and collaboration platforms</li>
                    <li><i className="bi bi-check-circle"></i> IT Training — professional courses and hands-on training programs</li>
                  </ul>

                  <h4 className="feature-heading">Approach</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Expert Team: certified engineers and hands-on practitioners</li>
                    <li><i className="bi bi-check-circle"></i> Modern Technology: automation-first, scalable design</li>
                  </ul>

                  <h4 className="feature-heading">Technologies</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Microsoft Stack: C#, .NET Core, ASP.NET</li>
                    <li><i className="bi bi-check-circle"></i> Web & Backend: React, Node.js, SQL Server</li>
                    <li><i className="bi bi-check-circle"></i> Database Systems: SQL Server, MongoDB</li>
                  </ul>
                </div>
              </div>

              <a href="/#contact" className="service-card-button">
                Get Started
              </a>
            </div>

            {/* Card 3 - Featured/Professional Card (Cybersecurity) */}
            <div className="service-card service-card-featured">
              <div className="service-card-header">
                <h3 className="service-card-title">Cybersecurity</h3>
                <p className="service-card-description">
                  Through our subsidiary company GUE Cyber Limited, we provide comprehensive cybersecurity services: threat analysis,
                  incident response, penetration testing and ongoing monitoring to protect your digital assets.
                </p>
              </div>

              <div className="service-card-body">
                <h4 className="feature-heading">CBT Centers Development</h4>
                <p className="service-info">
                  We are developing state-of-the-art Computer-Based Test centers in Wannue for educational examinations
                </p>

                <h4 className="feature-heading">Network Infrastructure</h4>
                <p className="service-info">Design and implementation of secure network systems</p>

                <h4 className="feature-heading">Technical Support</h4>
                <p className="service-info">Ongoing IT support and maintenance services</p>

                <div className="service-features">
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> <strong>JAMB</strong> - Joint Admissions and Matriculation Board</li>
                    <li><i className="bi bi-check-circle"></i> <strong>NECO</strong> - National Examinations Council</li>
                    <li><i className="bi bi-check-circle"></i> <strong>WAEC</strong> - West African Examinations Council</li>
                  </ul>

                  <p className="service-info">
                    Providing secure, reliable, and modern testing environments for students.
                  </p>

                  <h4 className="feature-heading">Approach</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Ongoing Support: managed monitoring and incident response</li>
                    <li><i className="bi bi-check-circle"></i> Client-Focused Solutions: tailored security for each client</li>
                  </ul>

                  <h4 className="feature-heading">Technologies</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Security Tools: advanced encryption, firewall & SIEM platforms</li>
                    <li><i className="bi bi-check-circle"></i> Cloud Platforms: AWS, Azure for resilient deployments</li>
                  </ul>

                  <h4 className="feature-heading">Core Offerings</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Cybersecurity Solutions — threat analysis, penetration testing, incident response, and managed monitoring</li>
                  </ul>
                </div>
              </div>

              <a href="/#contact" className="service-card-button service-card-button-featured">
                Get Started
              </a>
            </div>

            {/* Card 4 - Estates */}
            <div className="service-card service-card-standard">
              <div className="service-card-header">
                <h3 className="service-card-title">Estates</h3>
                <p className="service-card-description">
                  Through our company GUE REALTY LIMITED we provide estates and facilities technology services: security systems, site IT
                  infrastructure, monitoring and managed services for estates and properties.
                </p>
              </div>

              <div className="service-card-body">
                <div className="service-features">
                  <h4 className="feature-heading">Technologies</h4>
                  <ul className="feature-list">
                    <li><i className="bi bi-check-circle"></i> Cloud Platforms: Azure, Google Cloud for managed estate services</li>
                    <li><i className="bi bi-check-circle"></i> Security & Monitoring: integrated CCTV, access control platforms</li>
                  </ul>
                </div>
              </div>

              <a href="/#contact" className="service-card-button">
                Get Started
              </a>
            </div>
          </div>

          {/* CTA Section */}
          <div className="services-cta">
            <a href="/#contact" className="services-cta-button">
              Get Started Today
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default Services;
