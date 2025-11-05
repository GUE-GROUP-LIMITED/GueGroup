import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import companies from '../data/companies';

// Use public/ URLs for images (Vite serves public directory at root)
const img1 = '/img/img (1).jpg'
const img2 = '/img/img (2).jpg'
const img3 = '/img/img (3).jpg'

const About = () => {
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

        // Observe all elements with animate-on-scroll class
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="about-section" id="about">
            <div className="about-container">
                {/* Header Section */}
                <div className="about-header">
                    <h1 className="about-title">About GUE Group</h1>
                    <p className="about-subtitle">
                        A diversified holdings company strategically managing specialist subsidiaries across cybersecurity,
                        engineering, and sustainable real estate development. Our portfolio companies deliver innovative
                        solutions that drive growth and create lasting value across Africa and beyond.
                    </p>
                </div>

                {/* Group overview and portfolio structure */}
                <div className="group-overview-section animate-on-scroll">
                    <div className="overview-grid">
                        {/* Left Content */}
                        <div className="overview-content">
                            <h2 className="section-heading">Our Strategic Approach</h2>
                            <p className="section-description">
                                GUE Group operates as a strategic parent company that enables focused subsidiaries to excel
                                in their specialized domains while facilitating collaboration on complex, multi-disciplinary projects.
                                Each subsidiary maintains deep sector expertise while benefiting from group-wide resources and synergies.
                            </p>

                            <div className="value-propositions">
                                <div className="value-item">
                                    <div className="value-icon">
                                        <i className="bi bi-bullseye"></i>
                                    </div>
                                    <div className="value-content">
                                        <h4>Specialized Excellence</h4>
                                        <p>Each subsidiary focuses on their core competencies, ensuring deep expertise and market leadership</p>
                                    </div>
                                </div>

                                <div className="value-item">
                                    <div className="value-icon">
                                        <i className="bi bi-diagram-3"></i>
                                    </div>
                                    <div className="value-content">
                                        <h4>Integrated Solutions</h4>
                                        <p>Cross-subsidiary collaboration enables comprehensive solutions for complex challenges</p>
                                    </div>
                                </div>

                                <div className="value-item">
                                    <div className="value-icon">
                                        <i className="bi bi-award"></i>
                                    </div>
                                    <div className="value-content">
                                        <h4>ESG Commitment</h4>
                                        <p>Environmental, Social, and Governance principles guide all our investment and operational decisions</p>
                                    </div>
                                </div>
                            </div>

                            <div className="cta-section">
                                <p>Discover how our portfolio companies can address your organization's specific needs.</p>
                                <Link to="/subsidiaries" className="cta-button">Explore Our Subsidiaries</Link>
                            </div>
                        </div>

                        {/* Right Visual - Portfolio Overview */}
                        <div className="overview-visual animate-on-scroll">
                            <div className="portfolio-structure">
                                <div className="parent-company">
                                    <div className="company-logo">
                                        <img src="/img/logo.png" alt="GUE Group" />
                                    </div>
                                    <h3>GUE Group</h3>
                                    <p>Holdings Company</p>
                                </div>

                                <div className="subsidiaries-connection">
                                    <div className="connection-line"></div>
                                    <div className="subsidiaries-grid">
                                        {companies.map((company, index) => (
                                            <div key={company.slug} className={`subsidiary-node animate-on-scroll`} style={{ animationDelay: `${index * 0.2}s` }}>
                                                <div className="subsidiary-icon">
                                                    <img src={company.logo} alt={company.name} />
                                                </div>
                                                <h4>{company.name.replace(' Limited', '')}</h4>
                                                <p>{company.specialization}</p>
                                                <div className="key-stat">
                                                    <span>{company.keyStats[0]?.value || '20+'}</span>
                                                    <small>{company.keyStats[0]?.label || 'Projects'}</small>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sector Expertise Section */}
                <div className="sector-expertise-section animate-on-scroll">
                    <h2 className="section-heading">Our Portfolio Sectors</h2>
                    <p className="section-intro">
                        Three focused subsidiaries delivering specialized expertise across high-growth sectors
                    </p>

                    <div className="sectors-grid">
                        {companies.map((company, index) => (
                            <div key={company.slug} className={`sector-card animate-on-scroll`} style={{ animationDelay: `${index * 0.15}s` }}>
                                <div className="sector-header">
                                    <div className="sector-icon">
                                        {company.slug === 'gue-cyber' && <i className="bi bi-shield-check"></i>}
                                        {company.slug === 'gue-engineering' && <i className="bi bi-gear-fill"></i>}
                                        {company.slug === 'gue-realty' && <i className="bi bi-building"></i>}
                                    </div>
                                    <h3>{company.name}</h3>
                                    <p className="sector-tagline">{company.tagline}</p>
                                </div>

                                <div className="sector-description">
                                    <p>{company.description}</p>
                                </div>

                                <div className="sector-highlights">
                                    <h4>Key Capabilities</h4>
                                    <ul>
                                        {company.services.slice(0, 3).map((service, idx) => (
                                            <li key={idx}>
                                                <i className="bi bi-check-circle-fill"></i>
                                                {service}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="sector-stats">
                                    <div className="stats-row">
                                        {company.keyStats.slice(0, 2).map((stat, idx) => (
                                            <div key={idx} className="stat-item">
                                                <span className="stat-value">{stat.value}</span>
                                                <span className="stat-label">{stat.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="sector-cta">
                                    <a href={company.url} target="_blank" rel="noopener noreferrer" className="sector-link">
                                        Visit {company.name.replace(' Limited', '')}
                                        <i className="bi bi-arrow-right"></i>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Group Performance Metrics */}
                <div className="performance-metrics-section animate-on-scroll">
                    <h2 className="section-heading">Group Performance</h2>
                    <p className="section-intro">
                        Combined achievements across our portfolio companies demonstrate our commitment to excellence
                    </p>

                    <div className="metrics-grid">
                        <div className="metric-card">
                            <div className="metric-icon">
                                <i className="bi bi-briefcase-fill"></i>
                            </div>
                            <div className="metric-content">
                                <h3>40+</h3>
                                <p>Combined Projects Delivered</p>
                                <small>Across all subsidiaries</small>
                            </div>
                        </div>

                        <div className="metric-card">
                            <div className="metric-icon">
                                <i className="bi bi-currency-exchange"></i>
                            </div>
                            <div className="metric-content">
                                <h3>₦5B+</h3>
                                <p>Real Estate Value Transacted</p>
                                <small>Through GUE Realty operations</small>
                            </div>
                        </div>

                        <div className="metric-card">
                            <div className="metric-icon">
                                <i className="bi bi-people-fill"></i>
                            </div>
                            <div className="metric-content">
                                <h3>1000+</h3>
                                <p>Satisfied Clients</p>
                                <small>Across all portfolio companies</small>
                            </div>
                        </div>

                        <div className="metric-card">
                            <div className="metric-icon">
                                <i className="bi bi-geo-alt-fill"></i>
                            </div>
                            <div className="metric-content">
                                <h3>15+</h3>
                                <p>Countries Served</p>
                                <small>Africa and international markets</small>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ESG Commitment Section */}
                <div className="esg-commitment-section animate-on-scroll">
                    <div className="esg-content">
                        <div className="esg-text">
                            <h2 className="section-heading">Our ESG Commitment</h2>
                            <p className="section-description">
                                Environmental, Social, and Governance principles are embedded in everything we do.
                                From GUE Realty's sustainable development projects to GUE Cyber's secure digital transformation
                                initiatives, we ensure our operations create positive impact for communities and stakeholders.
                            </p>

                            <div className="esg-pillars">
                                <div className="pillar">
                                    <i className="bi bi-tree-fill"></i>
                                    <h4>Environmental</h4>
                                    <p>Sustainable development and green technology adoption</p>
                                </div>
                                <div className="pillar">
                                    <i className="bi bi-heart-fill"></i>
                                    <h4>Social</h4>
                                    <p>Community development and skills training programs</p>
                                </div>
                                <div className="pillar">
                                    <i className="bi bi-clipboard-check-fill"></i>
                                    <h4>Governance</h4>
                                    <p>Transparent operations and ethical business practices</p>
                                </div>
                            </div>
                        </div>

                        <div className="esg-visual">
                            <img src={img1} alt="ESG commitment" className="esg-image" />
                        </div>
                    </div>
                </div>

                {/* Contact CTA */}
                <div className="contact-cta-section animate-on-scroll">
                    <div className="cta-content">
                        <h2>Ready to Partner with GUE Group?</h2>
                        <p>
                            Whether you need cybersecurity expertise, engineering solutions, or sustainable real estate development,
                            our portfolio companies are ready to deliver exceptional results.
                        </p>
                        <div className="cta-buttons">
                            <a href="#contact" className="cta-button primary">Contact Us Today</a>
                            <Link to="/subsidiaries" className="cta-button secondary">View All Subsidiaries</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
