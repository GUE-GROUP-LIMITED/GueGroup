import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/investor-relations.css';

const InvestorRelations = () => {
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

  const financialHighlights = [
    { label: 'Operating Businesses', value: '4', trend: 'Growing' },
    { label: 'Years in Operation', value: '15+', trend: 'Stable' },
    { label: 'Regional Presence', value: 'Africa & Global', trend: 'Expanding' },
    { label: 'Strategic Platforms', value: '3+', trend: 'Scaling' }
  ];

  const reports = [
    { year: '2026', title: 'Interim Report Q1 2026', type: 'Financial Report', date: 'March 2026' },
    { year: '2025', title: 'Annual Report & Accounts 2025', type: 'Annual Report', date: 'February 2026' },
    { year: '2025', title: 'Sustainability Report 2025', type: 'ESG Report', date: 'February 2026' },
  ];

  const newsItems = [
    { title: 'GUE Industries Launches Manufacturing Operations', date: 'March 2026', category: 'Corporate News' },
    { title: 'GUE Realty Completes First Industrial Park Project', date: 'February 2026', category: 'Corporate News' },
    { title: 'GUE Group Commits to ESG Excellence', date: 'January 2026', category: 'Sustainability' },
    { title: 'GUE Cyber Expands AI and Cybersecurity Services', date: 'December 2025', category: 'Business News' }
  ];

  const businesses = [
    {
      name: 'GUE Cyber Limited',
      sector: 'Cybersecurity & Digital Systems',
      focus: 'AI Systems, Cybersecurity, Cloud Engineering, Enterprise IT',
      url: 'https://guecyber.com'
    },
    {
      name: 'GUE Engineering Limited',
      sector: 'Engineering & Mobility',
      focus: 'Automotive Engineering, Vehicle Refurbishment, Industrial Services',
      url: 'https://www.gueengineering.com/'
    },
    {
      name: 'GUE Realty Limited',
      sector: 'Real Estate & Infrastructure',
      focus: 'Industrial Real Estate, Property Investment, Logistics Infrastructure',
      url: 'https://www.guerealty.com/'
    },
    {
      name: 'GUE Industries Limited',
      sector: 'Industrial Manufacturing',
      focus: 'Manufacturing Operations, Process Engineering, Plant Setup',
      url: 'https://www.gueindustries.com/'
    }
  ];

  return (
    <main className="ir-page">
      <Navbar />

      {/* Hero Section */}
      <section className="ir-hero">
        <div className="ir-hero-container">
          <span className="ir-badge">Investor Relations</span>
          <h1>Building Long-Term Shareholder Value</h1>
          <p>
            Transparent information about GUE Group's financial performance, corporate governance,
            and strategic direction for investors and stakeholders.
          </p>
        </div>
      </section>

      <section className="ir-content">
        <div className="ir-container">

          {/* Financial Highlights */}
          <div className="highlights-section animate-on-scroll">
            <div className="highlights-header">
              <span className="section-badge">Key Metrics</span>
              <h2>Financial Highlights</h2>
            </div>
            <div className="highlights-grid">
              {financialHighlights.map((item, idx) => (
                <div key={idx} className="highlight-card">
                  <div className="highlight-value">{item.value}</div>
                  <div className="highlight-label">{item.label}</div>
                  <div className={`highlight-trend ${item.trend.toLowerCase()}`}>{item.trend}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Corporate Structure */}
          <div className="structure-section animate-on-scroll">
            <div className="structure-header">
              <span className="section-badge">Portfolio</span>
              <h2>Group Corporate Structure</h2>
            </div>
            <div className="structure-node">
              <span className="node-label">Holding Company</span>
              <strong>GUE Group Limited</strong>
            </div>
            <div className="businesses-grid">
              {businesses.map((business, idx) => (
                <div key={idx} className="business-card">
                  <span className="business-sector">{business.sector}</span>
                  <h3>{business.name}</h3>
                  <p>{business.focus}</p>
                  <a href={business.url} target="_blank" rel="noopener noreferrer" className="business-link">
                    Visit Website →
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Reports */}
          <div className="reports-section animate-on-scroll">
            <div className="reports-header">
              <span className="section-badge">Financial Reports</span>
              <h2>Annual & Interim Reports</h2>
              <p>Download our latest financial reports and corporate disclosures</p>
            </div>
            <div className="reports-list">
              {reports.map((report, idx) => (
                <div key={idx} className="report-item">
                  <div className="report-info">
                    <span className="report-year">{report.year}</span>
                    <h3>{report.title}</h3>
                    <div className="report-meta">
                      <span className="report-type">{report.type}</span>
                      <span className="report-date">{report.date}</span>
                    </div>
                  </div>
                  <a href="#" className="report-download">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2V14M12 14L7 9M12 14L17 9M2 16V20C2 21.1046 2.89543 22 4 22H20C21.1046 22 22 21.1046 22 20V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Download
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Corporate Governance */}
          <div className="governance-section animate-on-scroll">
            <div className="governance-header">
              <span className="section-badge">Corporate Governance</span>
              <h2>Board & Governance</h2>
            </div>
            <div className="governance-grid">
              <div className="governance-card">
                <h3>Board of Directors</h3>
                <p>Experienced leadership guiding strategic decisions and stakeholder interests.</p>
                <a href="#" className="governance-link">View Board →</a>
              </div>
              <div className="governance-card">
                <h3>Corporate Policies</h3>
                <p>Review our governance policies, code of conduct, and compliance frameworks.</p>
                <a href="#" className="governance-link">View Policies →</a>
              </div>
              <div className="governance-card">
                <h3>Risk Management</h3>
                <p>Understanding our risk mitigation strategies and compliance programs.</p>
                <a href="#" className="governance-link">View Framework →</a>
              </div>
              <div className="governance-card">
                <h3>Stakeholder Communications</h3>
                <p>Access our corporate announcements and stakeholder updates.</p>
                <a href="#" className="governance-link">View Communications →</a>
              </div>
            </div>
          </div>

          {/* News & Events */}
          <div className="news-section animate-on-scroll">
            <div className="news-header">
              <span className="section-badge">News & Events</span>
              <h2>Latest Updates</h2>
              <p>Stay informed about GUE Group announcements and corporate milestones</p>
            </div>
            <div className="news-list">
              {newsItems.map((news, idx) => (
                <div key={idx} className="news-item">
                  <div className="news-date">{news.date}</div>
                  <div className="news-content">
                    <span className="news-category">{news.category}</span>
                    <h3>{news.title}</h3>
                  </div>
                  <div className="news-arrow">→</div>
                </div>
              ))}
            </div>
          </div>

          {/* IR Contact */}
          <div className="ir-contact animate-on-scroll">
            <div className="contact-inner">
              <h2>Investor Relations Contact</h2>
              <p>For investor inquiries, media requests, or corporate information:</p>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-label">Email</div>
                  <a href="mailto:ir@guegroup.com">ir@guegroup.com</a>
                </div>
                <div className="contact-item">
                  <div className="contact-label">Phone</div>
                  <a href="tel:+2347046952003">+234 704 695 2003</a>
                </div>
                <div className="contact-item">
                  <div className="contact-label">Office</div>
                  <span>Wannune, Benue, Nigeria</span>
                </div>
              </div>
              <Link to="/contact" className="contact-btn">
                Contact IR Team
              </Link>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
};

export default InvestorRelations;
