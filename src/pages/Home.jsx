import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import companies from "../data/companies";
import "../css/strategy.css";

const Home = () => {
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

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const featuredCompanies = companies.slice(0, 7);

  return (
    <main>
      <header>
        <Navbar />
      </header>

      <section className="hero-section home-hero-section">
        <div className="home-hero-grid">
          <div className="hero-copy animate-on-scroll">
            <span className="hero-badge">HOLDING COMPANY</span>
            <h1 className="hero-headline">
              Gue Group Limited
              <span>Integrated, multi-sector, built for long-term scale.</span>
            </h1>
            <p className="hero-description">
              Gue Group Limited is a holding company with a structured portfolio of subsidiaries across technology, engineering, mobility, real estate, infrastructure, education, and smart agriculture.
            </p>
            <p className="hero-lead">
              We provide governance, capital allocation, and strategic oversight while each subsidiary focuses on its own operational growth.
            </p>

            <div className="hero-actions">
              <Link to="/subsidiaries" className="hero-primary-action">View Subsidiaries</Link>
              <Link to="/investor-relations" className="hero-secondary-action">Corporate Structure</Link>
            </div>

            <div className="hero-metrics">
              <div className="metric-card">
                <strong>7</strong>
                <span>Subsidiaries</span>
              </div>
              <div className="metric-card">
                <strong>7</strong>
                <span>Strategic Sectors</span>
              </div>
              <div className="metric-card">
                <strong>2024</strong>
                <span>Holding Company Incorporated</span>
              </div>
            </div>
          </div>

          <div className="hero-panel animate-on-scroll">
            <div className="hero-panel-card">
              <img
                src="/img/hero.png"
                alt="Modern corporate headquarters"
              />
              <div className="hero-panel-content">
                <span>Corporate Overview</span>
                <h2>Owns and coordinates a portfolio of operating businesses.</h2>
                <p>
                  The group is structured to support independent subsidiaries while maintaining a unified holding-company strategy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="overview-section" id="about">
        <div className="section-shell">
          <div className="section-heading-block animate-on-scroll">
            <span className="section-badge">About the Group</span>
            <h2>Why Gue Group is structured as a holding company</h2>
            <p>
              A holding-company model allows the group to create value through ownership, governance, and portfolio management rather than a single operating business.
            </p>
          </div>

          <div className="overview-grid">
            <div className="overview-card animate-on-scroll">
              <h3>Governance</h3>
              <p>Centralized leadership sets direction, standards, and capital priorities across the portfolio.</p>
            </div>
            <div className="overview-card animate-on-scroll">
              <h3>Portfolio Growth</h3>
              <p>Each subsidiary can scale independently while remaining aligned to the group’s long-term strategy.</p>
            </div>
            <div className="overview-card animate-on-scroll">
              <h3>Risk Balance</h3>
              <p>Multiple sectors spread opportunity and reduce reliance on one market or operating model.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="section-shell">
          <div className="section-heading-block animate-on-scroll">
            <span className="section-badge">Operating Model</span>
            <h2>How the holding company creates value</h2>
          </div>

          <div className="services-grid">
            <div className="service-card animate-on-scroll">
              <span className="service-number">01</span>
              <h3>Capital allocation</h3>
              <p>We direct resources to subsidiaries and opportunities with the strongest long-term potential.</p>
            </div>
            <div className="service-card animate-on-scroll">
              <span className="service-number">02</span>
              <h3>Shared oversight</h3>
              <p>Group-level oversight supports discipline, consistency, and clear reporting across subsidiaries.</p>
            </div>
            <div className="service-card animate-on-scroll">
              <span className="service-number">03</span>
              <h3>Strategic expansion</h3>
              <p>New platforms can be added as the group expands into adjacent markets and sectors.</p>
            </div>
            <div className="service-card animate-on-scroll">
              <span className="service-number">04</span>
              <h3>Operational independence</h3>
              <p>Subsidiaries retain focus on their industries while benefiting from the holding company structure.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-section">
        <div className="section-shell">
          <div className="section-heading-block animate-on-scroll">
            <span className="section-badge">Subsidiary Portfolio</span>
            <h2>Our operating companies</h2>
          </div>

          <div className="portfolio-grid">
            {featuredCompanies.map((company) => (
              <article className="portfolio-card animate-on-scroll" key={company.slug}>
                <img src={company.image} alt={company.imageAlt} />
                <div className="portfolio-card-body">
                  <span>{company.category}</span>
                  <h3>{company.name}</h3>
                  <p>{company.tagline}</p>
                  <a href={company.url} target="_blank" rel="noopener noreferrer">Visit Website</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="insights-section">
        <div className="section-shell">
          <div className="section-heading-block animate-on-scroll">
            <span className="section-badge">Strategic View</span>
            <h2>What investors and partners should know</h2>
          </div>

          <div className="insights-grid">
            <div className="insight-card animate-on-scroll">
              <h3>Built for structure</h3>
              <p>The group is designed to keep ownership, control, and operating execution clearly separated.</p>
            </div>
            <div className="insight-card animate-on-scroll">
              <h3>Built for expansion</h3>
              <p>Each subsidiary adds depth to the portfolio while broadening the group’s sector coverage.</p>
            </div>
            <div className="insight-card animate-on-scroll">
              <h3>Built for credibility</h3>
              <p>The clear holding-company model makes the structure easier to understand for visitors, partners, and investors.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="section-shell cta-shell animate-on-scroll">
          <div>
            <span className="section-badge dark">Contact</span>
            <h2>Need the right subsidiary for a project?</h2>
            <p>Reach out to Gue Group and we’ll connect you with the right operating company inside the group.</p>
          </div>
          <Link to="/contact" className="cta-button">Contact the Group</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Home;

