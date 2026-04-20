import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/careers.css';

const Careers = () => {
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

  const programs = [
    {
      title: 'Career Opportunities',
      description: 'Full-time and contract positions across technology, mobility, engineering, infrastructure, education, and smart agriculture.',
      items: [
        'Software Engineers and Developers',
        'Systems Engineers and Architects',
        'Operations and Project Managers',
        'Automotive Engineers',
        'Infrastructure and Real Estate Professionals'
      ]
    },
    {
      title: 'Internship Programs',
      description: 'Hands-on experience for emerging talent across our core sectors.',
      items: [
        'Engineering internships',
        'Technology internships',
        'Administration and operations internships'
      ]
    },
    {
      title: 'Engineering Training',
      description: 'Professional development and technical training programs.',
      items: [
        'Industrial engineering certification',
        'Technical skills development',
        'Leadership and management training'
      ]
    },
    {
      title: 'Technology Fellowships',
      description: 'Advanced development programs for technology professionals.',
      items: [
        'AI and machine learning specialization',
        'Cloud architecture programs',
        'Cybersecurity fellowships'
      ]
    }
  ];

  return (
    <main className="careers-page">
      <Navbar />

      <section className="careers-hero">
        <div className="hero-container">
          <div className="careers-hero-copy">
            <span className="hero-badge">Careers</span>
            <h1>Join Our Team</h1>
            <p>
              Gue Group Limited is building Africa's future through technology, mobility, engineering,
              infrastructure, education, and smart agriculture.
              Join us to work on meaningful projects that transform industries.
            </p>
          </div>
          <div className="careers-hero-visual" aria-hidden="true">
            <img src="/img/staff.png" alt="Gue Group Limited staff team" />
          </div>
        </div>
      </section>

      <section className="careers-content">
        <div className="careers-container">
          <div className="careers-intro animate-on-scroll">
            <h2>Opportunities at Gue Group Limited</h2>
            <p>
              We're seeking talented professionals across our multi-sector subsidiaries to join
              our growing team and contribute to Africa's industrial development.
            </p>
          </div>

          <div className="programs-grid">
            {programs.map((program, idx) => (
              <div key={idx} className="program-card animate-on-scroll">
                <h3>{program.title}</h3>
                <p className="program-desc">{program.description}</p>
                <ul className="program-items">
                  {program.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="careers-benefits animate-on-scroll">
            <h2>Why Join Gue Group Limited</h2>
            <div className="benefits-grid">
              <div className="benefit-item">
                <h4>Innovation</h4>
                <p>Work on cutting-edge technology and engineering solutions.</p>
              </div>
              <div className="benefit-item">
                <h4>Growth</h4>
                <p>Develop your career through continuous learning and advancement.</p>
              </div>
              <div className="benefit-item">
                <h4>Impact</h4>
                <p>Contribute to Africa's industrial transformation and economic growth.</p>
              </div>
              <div className="benefit-item">
                <h4>Collaboration</h4>
                <p>Work with talented teams across multiple sectors and disciplines.</p>
              </div>
            </div>
          </div>

          <div className="careers-cta animate-on-scroll">
            <h3>Ready to Apply?</h3>
            <p>Send your CV and cover letter to our careers team.</p>
            <a href="mailto:careers@guegroup.com" className="cta-button">
              Submit Your Application
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Careers;

