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
          <div className="info-sections-grid">
            {companies.map((company, index) => {
              const cardTypes = ['tracking', 'service', 'stats', 'innovation'];
              const cardType = cardTypes[index % 4];
              
              return (
                <div key={`info-${company.slug}`} className={`modern-info-card card-type-${cardType}`}>
                  {/* Card Type 1: Tracking/List Style */}
                  {cardType === 'tracking' && (
                    <>
                      <div className="card-header-section">
                        <div className="header-badge">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"/>
                            <polyline points="12 6 12 12 16 14"/>
                          </svg>
                          <span>{company.services[0] || 'Service'}</span>
                        </div>
                        <div className="header-badge">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                            <circle cx="12" cy="7" r="4"/>
                          </svg>
                          <span>{company.services[1] || 'Support'}</span>
                        </div>
                      </div>
                      
                      <div className="tracking-list">
                        {company.services.slice(0, 3).map((service, idx) => (
                          <div key={idx} className="tracking-item">{service}</div>
                        ))}
                      </div>

                      <div className="card-info-section">
                        <h3>{company.name}</h3>
                        {company.suggestedCAC && <p className="small-text">{company.suggestedCAC}</p>}
                      </div>

                      {company.templateDownload && (
                        <a href={company.templateDownload} download className="action-btn btn-light">
                          Download Template
                        </a>
                      )}
                    </>
                  )}

                  {/* Card Type 2: Service/Image Style */}
                  {cardType === 'service' && (
                    <>
                      <div className="card-image-header">
                        <img src={companyImages[index % companyImages.length]} alt={company.name} />
                        <div className="image-overlay-text">
                          <h3>{company.name}</h3>
                          <p>{company.services.join(' • ')}</p>
                        </div>
                      </div>
                      
                      <div className="card-info-section">
                        {company.suggestedCAC && <p className="small-text">{company.suggestedCAC}</p>}
                        {company.contact && (
                          <p className="contact-info">
                            {company.contact.name}<br/>
                            <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a><br/>
                            {company.contact.phone}
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  {/* Card Type 3: Stats/Metrics Style */}
                  {cardType === 'stats' && (
                    <>
                      <div className="stats-card-content">
                        <div className="big-stat">
                          <h2>{company.services.length}+</h2>
                          <p>Service Areas</p>
                        </div>
                        {company.suggestedCAC && (
                          <p className="stats-description">{company.suggestedCAC}</p>
                        )}
                      </div>

                      <div className="card-info-section">
                        <h4>{company.name}</h4>
                        {company.contact && (
                          <p className="contact-info">
                            {company.contact.name}<br/>
                            <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a>
                          </p>
                        )}
                      </div>

                      {company.templateDownload && (
                        <a href={company.templateDownload} download className="action-btn btn-dark">
                          Download Template
                        </a>
                      )}
                    </>
                  )}

                  {/* Card Type 4: Innovation/Feature Style */}
                  {cardType === 'innovation' && (
                    <>
                      <div className="innovation-content">
                        <div className="icon-badge-large">
                          <img src={company.logo} alt={company.name} />
                        </div>
                        <h3>{company.name}</h3>
                        {company.suggestedCAC && <p>{company.suggestedCAC}</p>}
                      </div>

                      <div className="card-info-section">
                        {company.contact && (
                          <p className="contact-info">
                            <strong>Contact:</strong><br/>
                            {company.contact.name}<br/>
                            <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a><br/>
                            {company.contact.phone}
                          </p>
                        )}
                      </div>

                      {company.templateDownload && (
                        <a href={company.templateDownload} download className="action-btn btn-dark">
                          Download Template
                        </a>
                      )}
                    </>
                  )}
                </div>
              );
            })}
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

        /* Modern Info Cards Grid */
        .info-sections-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-bottom: 40px;
        }

        .modern-info-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .modern-info-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
        }

        /* Card Type 1: Tracking Style (White with light green button) */
        .card-type-tracking {
          background: #ffffff;
          padding: 24px;
        }

        .card-header-section {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }

        .header-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          background: #f5f5f5;
          border-radius: 20px;
          font-size: 0.8rem;
          color: #555;
        }

        .header-badge svg {
          width: 14px;
          height: 14px;
        }

        .tracking-list {
          background: #fafafa;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 20px;
        }

        .tracking-item {
          padding: 10px 0;
          font-size: 0.9rem;
          color: #666;
          border-bottom: 1px solid #e8e8e8;
        }

        .tracking-item:last-child {
          border-bottom: none;
        }

        /* Card Type 2: Service/Image Style */
        .card-type-service {
          background: #1a1a1a;
          color: white;
        }

        .card-image-header {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .card-image-header img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .image-overlay-text {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px;
          background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 100%);
          color: white;
        }

        .image-overlay-text h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .image-overlay-text p {
          font-size: 0.85rem;
          line-height: 1.5;
          opacity: 0.9;
        }

        /* Card Type 3: Stats Style (White with big number) */
        .card-type-stats {
          background: #ffffff;
          padding: 32px 24px;
        }

        .stats-card-content {
          margin-bottom: 24px;
        }

        .big-stat {
          margin-bottom: 20px;
        }

        .big-stat h2 {
          font-size: 3rem;
          font-weight: 700;
          color: #0a0a0a;
          margin: 0 0 8px 0;
        }

        .big-stat p {
          font-size: 1rem;
          font-weight: 600;
          color: #0a0a0a;
          margin: 0;
        }

        .stats-description {
          font-size: 0.9rem;
          color: #666;
          line-height: 1.6;
        }

        /* Card Type 4: Innovation Style (Light green background) */
        .card-type-innovation {
          background: linear-gradient(135deg, #d4f4dd 0%, #e8f9ed 100%);
          padding: 32px 24px;
        }

        .innovation-content {
          margin-bottom: 24px;
        }

        .icon-badge-large {
          width: 48px;
          height: 48px;
          background: white;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .icon-badge-large img {
          width: 32px;
          height: 32px;
          object-fit: contain;
        }

        .innovation-content h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #0a0a0a;
          margin-bottom: 12px;
        }

        .innovation-content p {
          font-size: 0.9rem;
          color: #4a4a4a;
          line-height: 1.6;
        }

        /* Common Card Elements */
        .card-info-section {
          padding: 20px 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.05);
          margin-top: auto;
        }

        .card-type-tracking .card-info-section,
        .card-type-stats .card-info-section {
          border-top: 1px solid #e8e8e8;
        }

        .card-type-service .card-info-section {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          background: #1a1a1a;
        }

        .card-type-innovation .card-info-section {
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        .card-info-section h3,
        .card-info-section h4 {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0 0 8px 0;
        }

        .card-type-service .card-info-section h4 {
          color: white;
        }

        .small-text {
          font-size: 0.8rem;
          color: #888;
          line-height: 1.5;
          margin: 0;
        }

        .contact-info {
          font-size: 0.85rem;
          line-height: 1.6;
          margin: 0;
        }

        .card-type-service .contact-info {
          color: rgba(255, 255, 255, 0.8);
        }

        .contact-info a {
          color: #2563eb;
          text-decoration: none;
        }

        .card-type-service .contact-info a {
          color: #d4f4dd;
        }

        .contact-info a:hover {
          text-decoration: underline;
        }

        /* Action Buttons */
        .action-btn {
          width: 100%;
          padding: 12px 24px;
          border-radius: 50px;
          font-size: 0.95rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
          text-align: center;
          margin-top: 16px;
        }

        .btn-light {
          background: linear-gradient(135deg, #d4f4dd 0%, #e8f9ed 100%);
          color: #0a0a0a;
        }

        .btn-light:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .btn-dark {
          background: #0a0a0a;
          color: white;
        }

        .btn-dark:hover {
          background: #2a2a2a;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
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

        @media (max-width: 1200px) {
          .funders-container {
            padding: 0 20px;
          }

          .companies-cards {
            gap: 32px;
          }
        }

        @media (max-width: 1024px) {
          .funders-section {
            padding: 60px 20px;
          }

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

          .info-sections-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }

        @media (max-width: 768px) {
          .funders-section {
            padding: 40px 16px;
          }

          .funders-header {
            margin-bottom: 40px;
          }

          .funders-header h1 {
            font-size: 2rem;
          }

          .funders-header p {
            font-size: 0.95rem;
          }

          .companies-cards {
            gap: 24px;
          }

          .card-content-section h2 {
            font-size: 1.5rem;
          }

          .company-description {
            font-size: 0.9rem;
          }

          .stats-number {
            font-size: 2rem;
          }

          .stats-header h3 {
            font-size: 1.1rem;
          }

          .info-sections-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .card-type-tracking,
          .card-type-stats,
          .card-type-innovation {
            padding: 20px;
          }

          .card-image-header {
            height: 180px;
          }

          .big-stat h2 {
            font-size: 2.5rem;
          }

          .innovation-content h3 {
            font-size: 1.3rem;
          }

          .footer-note {
            padding: 24px;
          }

          .footer-note p {
            font-size: 0.9rem;
          }
        }

        @media (max-width: 480px) {
          .funders-header h1 {
            font-size: 1.75rem;
          }

          .card-content-section,
          .card-stats-section {
            padding: 24px 20px;
          }

          .card-content-section h2 {
            font-size: 1.3rem;
          }

          .learn-more-btn {
            padding: 10px 20px;
            font-size: 0.9rem;
          }

          .stats-badge {
            padding: 16px;
          }

          .stats-number {
            font-size: 1.75rem;
          }

          .card-type-tracking,
          .card-type-stats,
          .card-type-innovation {
            padding: 16px;
          }

          .card-image-header {
            height: 160px;
          }

          .big-stat h2 {
            font-size: 2rem;
          }

          .innovation-content h3 {
            font-size: 1.2rem;
          }

          .icon-badge-large {
            width: 40px;
            height: 40px;
          }

          .icon-badge-large img {
            width: 26px;
            height: 26px;
          }

          .action-btn {
            padding: 10px 20px;
            font-size: 0.9rem;
          }

          .header-badge {
            font-size: 0.75rem;
            padding: 6px 10px;
          }

          .card-info-section {
            padding: 16px 20px;
          }

          .card-info-section h3,
          .card-info-section h4 {
            font-size: 1rem;
          }
        }
      `}</style>

      <Footer />
    </main>
  );
};

export default ForFunders;
