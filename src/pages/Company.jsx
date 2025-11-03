import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import companies from '../data/companies';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const Company = () => {
  const { slug } = useParams();
  const company = companies.find(c => c.slug === slug);

  useEffect(() => {
    if (company && company.name) {
      document.title = `${company.name} — GUE Group`;
    } else {
      document.title = 'GUE Group | IT Training, Software Development, Cybersecurity & Estates';
    }
    return () => {
      document.title = 'GUE Group | IT Training, Software Development, Cybersecurity & Estates';
    };
  }, [company]);

  if (!company) {
    return (
      <main>
        <Navbar />
        <div className="container py-10">
          <h2>Company not found</h2>
          <p>The requested company does not exist.</p>
          <Link to="/services">Back to Services</Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <section className="company-hero-section">
        <div className="company-hero-container">
          {/* Left Content Section */}
          <div className="hero-content">
            <div className="company-logo-header">
              <img src={company.logo} alt={`${company.name} logo`} />
            </div>
            
            <h1 className="company-main-title">{company.name}</h1>
            <p className="company-subtitle">{company.services.join(' • ')}</p>
            
            <p className="company-description">
              {company.suggestedCAC || `${company.name} provides specialized services across multiple domains, delivering excellence and innovation to our clients.`}
            </p>

            <div className="hero-cta-buttons">
              {company.templateDownload && (
                <a href={company.templateDownload} download className="btn-primary-cta">
                  Download Template
                </a>
              )}
              <a href={company.url} target="_blank" rel="noopener noreferrer" className="btn-primary-cta btn-outline">
                Visit Website
              </a>
            </div>

            {/* Stats Section */}
            <div className="company-stats">
              <div className="stat-item">
                <h3>{company.services.length}+</h3>
                <p>Key Services</p>
              </div>
              <div className="stat-item">
                <h3>15k+</h3>
                <p>Active Users</p>
              </div>
              <div className="stat-item">
                <h3>2k+</h3>
                <p>Projects</p>
              </div>
            </div>
          </div>

          {/* Right Visual Section */}
          <div className="hero-visual">
            <div className="visual-shapes">
              {/* Decorative shapes matching screenshot */}
              <div className="shape shape-circle shape-cyan"></div>
              <div className="shape shape-circle shape-red"></div>
              <div className="shape shape-rounded shape-purple"></div>
              <div className="shape shape-rounded shape-blue"></div>
              <div className="shape shape-accent shape-light-blue"></div>
              <div className="shape shape-accent shape-orange"></div>
            </div>
            
            {/* Profile images */}
            {/* <div className="profile-images">
              <div className="profile-image profile-1">
                <img src="/img/img (1).jpg" alt="Team member" />
              </div>
              <div className="profile-image profile-2">
                <img src="/img/img (2).jpg" alt="Team member" />
              </div>
              <div className="profile-image profile-3">
                <img src="/img/img (3).jpg" alt="Team member" />
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="company-services-section">
        <div className="services-container">
          <h2>Key Services</h2>
          <div className="services-grid">
            {company.services.map((service, i) => (
              <div key={i} className="service-card">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                </div>
                <h3>{service}</h3>
              </div>
            ))}
          </div>

          {company.legacyServices && company.legacyServices.length > 0 && (
            <div className="legacy-services">
              <h3>Technical Services (Detailed)</h3>
              <ul>
                {company.legacyServices.map((ls, k) => (
                  <li key={k}>{ls}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Funding & CAC Section */}
      {company.alignedPrograms && (
        <section className="funding-section">
          <div className="funding-container">
            <h2>Funding Alignment</h2>
            <p className="section-intro">This company is a strong candidate for the following programs and funds — use these to guide loan or grant applications.</p>
            
            <div className="funding-cards">
              {company.alignedPrograms.map((ap, idx) => (
                <div key={idx} className="funding-card">
                  <h3>{ap.bank}</h3>
                  <p>{ap.programs.join(', ')}</p>
                  {ap.bank === 'BOI' && (
                    <a href="https://www.boi.ng/" target="_blank" rel="noopener noreferrer" className="funding-link">
                      BOI programs & guidance →
                    </a>
                  )}
                  {ap.bank === 'BOA' && (
                    <a href="https://boanig.com/" target="_blank" rel="noopener noreferrer" className="funding-link">
                      BOA programs & guidance →
                    </a>
                  )}
                </div>
              ))}
            </div>

            {company.suggestedCAC && (
              <div className="cac-description">
                <h3>Suggested CAC Description</h3>
                <p>{company.suggestedCAC}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Contact Section */}
      {company.contact && (
        <section className="company-contact-section">
          <div className="contact-container">
            <h2>Get in Touch</h2>
            <div className="contact-info-card">
              <div className="contact-detail">
                <strong>Contact Person:</strong>
                <p>{company.contact.name}</p>
              </div>
              <div className="contact-detail">
                <strong>Email:</strong>
                <p><a href={`mailto:${company.contact.email}`}>{company.contact.email}</a></p>
              </div>
              <div className="contact-detail">
                <strong>Phone:</strong>
                <p>{company.contact.phone}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <style jsx>{`
        .company-hero-section {
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
          padding: 80px 20px;
          min-height: 80vh;
          display: flex;
          align-items: center;
        }

        .company-hero-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .hero-content {
          padding-right: 20px;
        }

        .company-logo-header {
          width: 64px;
          height: 64px;
          background: white;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .company-logo-header img {
          width: 48px;
          height: 48px;
          object-fit: contain;
        }

        .company-main-title {
          font-size: 3rem;
          font-weight: 700;
          color: #0a0a0a;
          margin-bottom: 16px;
          line-height: 1.2;
        }

        .company-subtitle {
          font-size: 1.5rem;
          font-weight: 600;
          color: #2563eb;
          margin-bottom: 24px;
        }

        .company-description {
          font-size: 1rem;
          color: #555;
          line-height: 1.8;
          margin-bottom: 32px;
        }

        .hero-cta-buttons {
          display: flex;
          gap: 16px;
          margin-bottom: 40px;
        }

        .btn-primary-cta {
          background: #2563eb;
          color: white;
          padding: 14px 32px;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-block;
        }

        .btn-primary-cta:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }

        .btn-outline {
          background: transparent;
          border: 2px solid #2563eb;
          color: #2563eb;
        }

        .btn-outline:hover {
          background: #2563eb;
          color: white;
        }

        .company-stats {
          display: flex;
          gap: 40px;
        }

        .stat-item h3 {
          font-size: 2rem;
          font-weight: 700;
          color: #0a0a0a;
          margin: 0 0 4px 0;
        }

        .stat-item p {
          font-size: 0.9rem;
          color: #666;
          margin: 0;
        }

        .hero-visual {
          position: relative;
          height: 500px;
        }

        .visual-shapes {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .shape {
          position: absolute;
          border-radius: 50%;
          z-index: 1;
        }

        .shape-circle {
          width: 200px;
          height: 200px;
        }

        .shape-rounded {
          width: 180px;
          height: 220px;
          border-radius: 40% 60% 60% 40% / 60% 40% 60% 40%;
        }

        .shape-accent {
          width: 80px;
          height: 80px;
        }

        .shape-cyan {
          background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);
          top: 10%;
          right: 10%;
        }

        .shape-red {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          top: 5%;
          right: 0;
          width: 150px;
          height: 150px;
        }

        .shape-purple {
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          bottom: 20%;
          right: 5%;
        }

        .shape-blue {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          bottom: 10%;
          right: 25%;
        }

        .shape-light-blue {
          background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
          top: 40%;
          left: 0;
        }

        .shape-orange {
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
          bottom: 35%;
          left: 10%;
        }

        .profile-images {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .profile-image {
          position: absolute;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid white;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
          z-index: 2;
        }

        .profile-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .profile-1 {
          width: 200px;
          height: 200px;
          top: 15%;
          left: 15%;
        }

        .profile-2 {
          width: 140px;
          height: 140px;
          bottom: 25%;
          right: 20%;
        }

        .profile-3 {
          width: 120px;
          height: 120px;
          bottom: 15%;
          left: 20%;
        }

        /* Services Section */
        .company-services-section {
          background: white;
          padding: 80px 20px;
        }

        .services-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .services-container h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #0a0a0a;
          margin-bottom: 40px;
          text-align: center;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          margin-bottom: 60px;
        }

        .service-card {
          background: #f8f9fa;
          padding: 32px 24px;
          border-radius: 16px;
          transition: all 0.3s ease;
        }

        .service-card:hover {
          background: linear-gradient(135deg, #d4f4dd 0%, #e8f9ed 100%);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
        }

        .service-icon {
          width: 48px;
          height: 48px;
          background: white;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          color: #2563eb;
        }

        .service-card h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #0a0a0a;
          margin: 0;
        }

        .legacy-services {
          background: #f8f9fa;
          padding: 32px;
          border-radius: 16px;
        }

        .legacy-services h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #0a0a0a;
          margin-bottom: 16px;
        }

        .legacy-services ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .legacy-services li {
          padding: 12px 0;
          color: #555;
          border-bottom: 1px solid #e0e0e0;
        }

        .legacy-services li:last-child {
          border-bottom: none;
        }

        /* Funding Section */
        .funding-section {
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
          padding: 80px 20px;
        }

        .funding-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .funding-container h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #0a0a0a;
          margin-bottom: 16px;
          text-align: center;
        }

        .section-intro {
          text-align: center;
          color: #555;
          margin-bottom: 40px;
          font-size: 1rem;
        }

        .funding-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 40px;
        }

        .funding-card {
          background: white;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .funding-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .funding-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2563eb;
          margin-bottom: 12px;
        }

        .funding-card p {
          color: #555;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .funding-link {
          color: #2563eb;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .funding-link:hover {
          color: #1d4ed8;
        }

        .cac-description {
          background: white;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        }

        .cac-description h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #0a0a0a;
          margin-bottom: 12px;
        }

        .cac-description p {
          color: #555;
          line-height: 1.8;
          margin: 0;
        }

        /* Contact Section */
        .company-contact-section {
          background: white;
          padding: 80px 20px;
        }

        .contact-container {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .contact-container h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #0a0a0a;
          margin-bottom: 40px;
        }

        .contact-info-card {
          background: linear-gradient(135deg, #d4f4dd 0%, #e8f9ed 100%);
          padding: 40px;
          border-radius: 16px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 32px;
          text-align: left;
        }

        .contact-detail strong {
          display: block;
          font-size: 0.9rem;
          color: #0a0a0a;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .contact-detail p {
          font-size: 1rem;
          color: #0a0a0a;
          margin: 0;
        }

        .contact-detail a {
          color: #2563eb;
          text-decoration: none;
        }

        .contact-detail a:hover {
          text-decoration: underline;
        }

        @media (max-width: 1200px) {
          .company-hero-section {
            padding: 60px 20px;
          }

          .company-hero-container {
            gap: 60px;
          }

          .hero-content {
            padding-right: 0;
          }
        }

        @media (max-width: 1024px) {
          .company-hero-container {
            grid-template-columns: 1fr;
            gap: 50px;
          }

          .hero-visual {
            height: 400px;
            order: -1;
          }

          .company-main-title {
            font-size: 2.5rem;
          }

          .company-subtitle {
            font-size: 1.3rem;
          }

          .profile-1 {
            width: 160px;
            height: 160px;
          }

          .profile-2 {
            width: 120px;
            height: 120px;
          }

          .profile-3 {
            width: 100px;
            height: 100px;
          }

          .shape-circle {
            width: 150px;
            height: 150px;
          }

          .shape-rounded {
            width: 130px;
            height: 160px;
          }

          .services-container,
          .funding-container {
            padding: 0 20px;
          }
        }

        @media (max-width: 768px) {
          .company-hero-section {
            padding: 50px 16px;
            min-height: auto;
          }

          .company-main-title {
            font-size: 2rem;
          }

          .company-subtitle {
            font-size: 1.1rem;
          }

          .company-description {
            font-size: 0.95rem;
          }

          .hero-cta-buttons {
            flex-direction: column;
            gap: 12px;
          }

          .btn-primary-cta,
          .btn-outline {
            width: 100%;
            text-align: center;
            justify-content: center;
          }

          .company-stats {
            flex-wrap: wrap;
            gap: 24px;
          }

          .stat-item {
            flex: 1 1 calc(50% - 12px);
            min-width: 120px;
          }

          .hero-visual {
            height: 350px;
          }

          /* Hide decorative shapes on tablets and below */
          .visual-shapes {
            display: none;
          }

          .profile-images {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 16px;
          }

          .profile-image {
            position: relative;
            top: auto;
            left: auto;
            right: auto;
            bottom: auto;
          }

          .profile-1 {
            width: 140px;
            height: 140px;
          }

          .profile-2 {
            width: 120px;
            height: 120px;
          }

          .profile-3 {
            width: 100px;
            height: 100px;
          }

          .company-services-section,
          .funding-section,
          .company-contact-section {
            padding: 60px 16px;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .service-card {
            padding: 24px 20px;
          }

          .funding-cards {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .funding-card {
            padding: 24px;
          }

          .contact-info-card {
            grid-template-columns: 1fr;
            gap: 24px;
            padding: 32px 24px;
          }

          .services-container h2,
          .funding-container h2,
          .contact-container h2 {
            font-size: 2rem;
          }

          .legacy-services {
            padding: 24px;
          }

          .cac-description {
            padding: 24px;
          }
        }

        @media (max-width: 480px) {
          .company-hero-section {
            padding: 40px 16px;
          }

          .company-logo-header {
            width: 56px;
            height: 56px;
          }

          .company-logo-header img {
            width: 40px;
            height: 40px;
          }

          .company-main-title {
            font-size: 1.75rem;
          }

          .company-subtitle {
            font-size: 1rem;
          }

          .company-description {
            font-size: 0.9rem;
          }

          .btn-primary-cta,
          .btn-outline {
            padding: 12px 24px;
            font-size: 0.95rem;
          }

          .company-stats {
            gap: 16px;
          }

          .stat-item h3 {
            font-size: 1.5rem;
          }

          .stat-item p {
            font-size: 0.85rem;
          }

          .hero-visual {
            height: 280px;
          }

          .profile-images {
            gap: 12px;
          }

          .profile-1 {
            width: 100px;
            height: 100px;
          }

          .profile-2 {
            width: 85px;
            height: 85px;
          }

          .profile-3 {
            width: 70px;
            height: 70px;
          }

          .services-container h2,
          .funding-container h2,
          .contact-container h2 {
            font-size: 1.75rem;
          }

          .service-card {
            padding: 20px 16px;
          }

          .service-icon {
            width: 40px;
            height: 40px;
          }

          .service-card h3 {
            font-size: 1rem;
          }

          .funding-card {
            padding: 20px;
          }

          .funding-card h3 {
            font-size: 1.25rem;
          }

          .contact-info-card {
            padding: 24px 20px;
          }

          .company-services-section,
          .funding-section,
          .company-contact-section {
            padding: 50px 16px;
          }
        }

        @media (max-width: 360px) {
          .company-main-title {
            font-size: 1.5rem;
          }

          .company-subtitle {
            font-size: 0.9rem;
          }

          .stat-item h3 {
            font-size: 1.25rem;
          }

          .profile-1 {
            width: 80px;
            height: 80px;
          }

          .profile-2 {
            width: 70px;
            height: 70px;
          }

          .profile-3 {
            width: 60px;
            height: 60px;
          }
        }
      `}</style>

      <Footer />
    </main>
  );
};

export default Company;
