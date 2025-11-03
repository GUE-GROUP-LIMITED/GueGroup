import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';

const ForFunders = () => {
  // Images for each company card
  const companyImages = [
    '/img/img (1).jpg',
    '/img/img (2).jpg',
    '/img/img (3).jpg',
    '/img/img (4).jpg'
  ];

  return (
    <main>
      <Navbar />
      <section className="funders-section">
        <div className="funders-container">
          <div className="funders-header">
            <h1>For Funders & Partners</h1>
            <p>This page summarises how each GUE Group company aligns to major development finance programs (BOI, BOA) and suggested CAC registration wording to streamline funding applications.</p>
          </div>

          <div className="companies-cards">
            {companies.map((company, index) => (
              <div key={company.slug} className="company-feature-card">
                {/* Left Content Section */}
                <div className="card-content-section">
                  <div className="company-logo-badge">
                    <img src={company.logo} alt={`${company.name} logo`} />
                  </div>
                  <h2>{company.name}</h2>
                  <p className="company-description">
                    {company.services.join(' • ')}
                  </p>
                  <button className="learn-more-btn">Discover more</button>
                </div>

                {/* Center Image Section */}
                <div className="card-image-section">
                  <img src={companyImages[index % companyImages.length]} alt={company.name} />
                  <div className="image-counter">{index + 1}/{companies.length}</div>
                </div>

                {/* Right Stats Section */}
                <div className="card-stats-section">
                  <div className="stats-header">
                    <h3>Funding Programs</h3>
                    <div className="stats-badge">
                      <span className="stats-number">{company.services.length}</span>
                      <span className="stats-label">Areas</span>
                    </div>
                  </div>
                  
                  <div className="stats-details">
                    <div className="stat-item">
                      <span className="stat-label">CAC Status</span>
                      <span className="stat-value">Ready</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Contact</span>
                      <span className="stat-value">{company.contact.name}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Information Sections */}
          <div className="info-sections">
            {companies.map((company) => (
              <div key={`info-${company.slug}`} className="info-card">
                <div className="info-header">
                  <img src={company.logo} alt={company.name} />
                  <h3>{company.name}</h3>
                </div>

                {company.suggestedCAC && (
                  <div className="info-block">
                    <h4>Suggested CAC Description</h4>
                    <p>{company.suggestedCAC}</p>
                  </div>
                )}

                {company.contact && (
                  <div className="info-block">
                    <h4>Contact Information</h4>
                    <p>
                      {company.contact.name}<br/>
                      <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a><br/>
                      {company.contact.phone}
                    </p>
                  </div>
                )}

                {company.templateDownload && (
                  <div className="info-block">
                    <a href={company.templateDownload} download className="download-btn">
                      Download Application Template
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="footer-note">
            <p>If you want, we can create downloadable application templates (cover letter + brief + suggested ask) per company to accelerate funding submissions. Let us know which subsidiaries to prioritise.</p>
          </div>
        </div>
      </section>

      <style jsx>{`
        .funders-section {
          background: #f8fafc;
          min-height: 100vh;
          padding: 80px 20px;
        }

        .funders-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .funders-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .funders-header h1 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #0a0a0a;
          margin-bottom: 16px;
        }

        .funders-header p {
          font-size: 1rem;
          color: #555;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .companies-cards {
          display: flex;
          flex-direction: column;
          gap: 40px;
          margin-bottom: 60px;
        }

        .company-feature-card {
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
          display: grid;
          grid-template-columns: 1fr 1.5fr 1fr;
          min-height: 400px;
        }

        .card-content-section {
          background: linear-gradient(135deg, #d4f4dd 0%, #e8f9ed 100%);
          padding: 48px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .company-logo-badge {
          width: 60px;
          height: 60px;
          background: white;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .company-logo-badge img {
          width: 40px;
          height: 40px;
          object-fit: contain;
        }

        .card-content-section h2 {
          font-size: 1.75rem;
          font-weight: 700;
          color: #0a0a0a;
          margin-bottom: 16px;
          line-height: 1.2;
        }

        .company-description {
          font-size: 0.95rem;
          color: #4a4a4a;
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .learn-more-btn {
          background: #0a0a0a;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          align-self: flex-start;
        }

        .learn-more-btn:hover {
          background: #2a2a2a;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .card-image-section {
          position: relative;
          overflow: hidden;
        }

        .card-image-section img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .image-counter {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .card-stats-section {
          background: #ffffff;
          padding: 48px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .stats-header {
          margin-bottom: 32px;
        }

        .stats-header h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #0a0a0a;
          margin-bottom: 16px;
        }

        .stats-badge {
          background: linear-gradient(135deg, #d4f4dd 0%, #e8f9ed 100%);
          padding: 20px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .stats-number {
          font-size: 2.5rem;
          font-weight: 700;
          color: #0a0a0a;
        }

        .stats-label {
          font-size: 0.9rem;
          color: #4a4a4a;
        }

        .stats-details {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-item .stat-label {
          font-size: 0.85rem;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .stat-item .stat-value {
          font-size: 1rem;
          font-weight: 600;
          color: #0a0a0a;
        }

        .info-sections {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 40px;
        }

        .info-card {
          background: white;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
        }

        .info-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
          padding-bottom: 20px;
          border-bottom: 2px solid #f0f0f0;
        }

        .info-header img {
          width: 48px;
          height: 48px;
          object-fit: contain;
        }

        .info-header h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #0a0a0a;
          margin: 0;
        }

        .info-block {
          margin-bottom: 24px;
        }

        .info-block:last-child {
          margin-bottom: 0;
        }

        .info-block h4 {
          font-size: 0.95rem;
          font-weight: 600;
          color: #0a0a0a;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .info-block p {
          font-size: 0.95rem;
          color: #555;
          line-height: 1.6;
          margin: 0;
        }

        .info-block a {
          color: #2563eb;
          text-decoration: none;
        }

        .info-block a:hover {
          text-decoration: underline;
        }

        .download-btn {
          display: inline-block;
          background: linear-gradient(135deg, #d4f4dd 0%, #e8f9ed 100%);
          color: #0a0a0a;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .download-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .footer-note {
          background: white;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
        }

        .footer-note p {
          font-size: 0.95rem;
          color: #555;
          line-height: 1.6;
          margin: 0;
        }

        @media (max-width: 1024px) {
          .company-feature-card {
            grid-template-columns: 1fr;
            min-height: auto;
          }

          .card-content-section,
          .card-stats-section {
            padding: 32px 24px;
          }

          .card-image-section {
            min-height: 300px;
          }
        }

        @media (max-width: 768px) {
          .funders-header h1 {
            font-size: 2rem;
          }

          .info-sections {
            grid-template-columns: 1fr;
          }

          .card-content-section h2 {
            font-size: 1.5rem;
          }

          .stats-number {
            font-size: 2rem;
          }
        }
      `}</style>

      <Footer />
    </main>
  );
};

export default ForFunders;
