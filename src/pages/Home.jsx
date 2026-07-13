import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Target, Clock, Globe } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useRevealChildren } from '../hooks/useScrollReveal';
import companies from '../data/companies';
import '../css/home.css';

/* ─── Ripple ─────────────────────────────────── */
const addRipple = (e) => {
  const btn = e.currentTarget;
  const circle = document.createElement('span');
  const d = Math.max(btn.clientWidth, btn.clientHeight);
  const r = btn.getBoundingClientRect();
  circle.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  circle.className = 'ripple';
  btn.querySelector('.ripple')?.remove();
  btn.appendChild(circle);
};

/* ─── Arrow SVG ──────────────────────────────── */
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const Home = () => {
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const heroPhotos = [
    '/img/officetables.jpeg',
    '/img/managerwithstaffinuniform.jpeg',
    '/img/manageratcompanybillboard.jpeg',
    '/img/officebuildingfront.jpeg',
  ];

  const REVEAL_SEL = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
  const heroReveal = useRevealChildren(REVEAL_SEL);
  const overviewRef = useRevealChildren(REVEAL_SEL);
  const storyRef = useRevealChildren(REVEAL_SEL);
  const portfolioRef = useRevealChildren(REVEAL_SEL);
  const ctaRef = useRevealChildren(REVEAL_SEL);

  useEffect(() => {
    const counters = document.querySelectorAll('[data-count]');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        const end = parseInt(target.dataset.count, 10);
        let start = 0;
        const step = Math.ceil(end / 40);
        const timer = setInterval(() => {
          start += step;
          if (start >= end) {
            target.textContent = end + (target.dataset.suffix || '');
            clearInterval(timer);
          } else {
            target.textContent = start + (target.dataset.suffix || '');
          }
        }, 35);
        obs.unobserve(target);
      });
    }, { threshold: 0.5 });

    counters.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % heroPhotos.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [heroPhotos.length]);

  const featured = companies;

  const portfolioTagsBySlug = {
    'gue-cyber': ['Cybersecurity', 'IT Support', 'CBT Center'],
    'gue-engineering': ['Software', 'AI & DevOps', 'UBA Moni'],
    'gue-realty': ['Real Estate', 'Investment', 'Development'],
    'gue-smart-farming': ['Agriculture', 'Feed Mill', 'Aquaculture'],
    'gue-industrial-parks': ['Manufacturing', 'Consumer Goods', 'AfCFTA'],
    'gue-educational': ['TVET', 'NBTE Accredited', 'LMS'],
    'gue-mobility': ['Mobility', 'Fleet', 'Smart Tech'],
    'gue-cyber-belgium': ['IT Consulting', 'Belgium', 'GueInsight'],
  };

  const getCountryCode = (country) => (country === 'Belgium' ? 'BE' : 'NG');
  const getPortfolioTags = (co) => portfolioTagsBySlug[co.slug] || [co.category, co.stage, co.regCountry];

  return (
    <main className="home-page">
      <Navbar />

      <section className="home-hero" ref={heroReveal}>
        <div className="home-hero__slides" aria-hidden="true">
          {heroPhotos.map((photo, index) => (
            <div
              key={photo}
              className={`home-hero__slide ${index === heroImageIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${photo})` }}
            />
          ))}
        </div>
        <div className="home-hero__bg" aria-hidden="true" />
        <div className="home-hero__grid" aria-hidden="true" />

        <div className="container">
          <div className="home-hero__inner">
            <div className="home-hero__eyebrow reveal" style={{ transitionDelay: '0ms' }}>
              <span className="hero-dot" aria-hidden="true" />
              <span>NG GUE GROUP LIMITED · RC 7501599 · INCORPORATED MAY 2024</span>
            </div>

            <h1 className="home-hero__title reveal" style={{ transitionDelay: '80ms' }}>
              One Group.<br />
              <span className="line-red">Eight Companies.</span><br />
              <span className="line-green">Endless Possibilities.</span>
            </h1>

            <p className="home-hero__desc reveal" style={{ transitionDelay: '240ms' }}>
              Gue Group Limited is a Nigerian multi-sector holding company with active subsidiaries across
              technology, cybersecurity, engineering, real estate, smart farming, industrial manufacturing,
              education, and mobility, operating across Nigeria and Belgium.
            </p>

            <div className="home-hero__actions reveal" style={{ transitionDelay: '320ms' }}>
              <Link to={{ pathname: '/', hash: '#subsidiaries' }} className="btn btn-primary" onClick={addRipple}>
                <span className="btn-arrow">Explore Our Companies <Arrow /></span>
              </Link>
              <Link to="/about" className="btn btn-outline">
                About the Group
              </Link>
            </div>

            <div className="hero-sectors reveal" style={{ transitionDelay: '400ms' }}>
              <span className="sector-pill pill-r">Technology</span>
              <span className="sector-pill pill-r">Cybersecurity</span>
              <span className="sector-pill pill-n">Engineering</span>
              <span className="sector-pill pill-n">Real Estate</span>
              <span className="sector-pill pill-n">Mobility</span>
              <span className="sector-pill pill-g">Smart Farming</span>
              <span className="sector-pill pill-g">Industrial Parks</span>
              <span className="sector-pill pill-g">Education</span>
            </div>
          </div>
        </div>
      </section>

      <div className="home-trust">
        <span className="home-trust__item">CAC Registered · RC 7501599</span>
        <span className="home-trust__item">8 Active Subsidiaries</span>
        <span className="home-trust__item">Nigeria &amp; Belgium</span>
        <span className="home-trust__item">Incorporated May 2024</span>
        <span className="home-trust__item">Tax ID: 2520774824861</span>
      </div>

      <section className="section home-overview" id="about" ref={overviewRef}>
        <div className="container">
          <div className="section-head">
            <div className="badge reveal">Group at a Glance</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Building Across Seven Sectors</h2>
          </div>

          <div className="home-glance-grid reveal-group">
            {[
              { value: '8', label: 'Active Subsidiaries', color: '#CC2020' },
              { value: '7', label: 'Sectors', color: '#1A7A3C' },
              { value: '2', label: 'Countries', color: '#4A6FA5' },
              { value: '2010', label: 'Origin Year', color: '#D97706' },
              { value: 'N+', label: 'Nigerian Operations', color: '#22C55E' },
              { value: 'E+', label: 'European Presence', color: '#0EA5E9' },
            ].map(({ value, label, color }) => (
              <article className="home-glance-card reveal" key={label}>
                <div className="home-glance-value" style={{ color }}>{value}</div>
                <div className="home-glance-label">{label}</div>
              </article>
            ))}
          </div>

          <div className="home-about-block reveal-group">
            <div className="badge reveal">About the Group</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Gue Group Limited</h2>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              Gue Group Limited (RC 7501599) is the holding company for a portfolio of eight active
              subsidiaries incorporated under the Companies and Allied Matters Act 2020. The Group was
              established in May 2024 to formalize a business portfolio that traces its roots to
              Gabbito ICT World, founded in Makurdi, Benue State in 2010.
            </p>
            <p className="reveal" style={{ transitionDelay: '240ms' }}>
              Over 16 years, the group's businesses evolved from a single IT support operation into
              a diversified group spanning technology, real estate, agriculture, manufacturing,
              education, and mobility, with an international presence in Belgium through Gue Cyber.
            </p>
            <p className="reveal" style={{ transitionDelay: '320ms' }}>
              The Group's mission is to build sustainable, Nigeria-led businesses that create employment,
              develop skills, and drive economic growth across the sectors in which it operates.
            </p>

            <Link to="/about" className="btn btn-primary reveal" style={{ transitionDelay: '380ms' }} onClick={addRipple}>
              <span className="btn-arrow">Read Full Group Story <Arrow /></span>
            </Link>
          </div>

          <div className="home-stats reveal-group">
            {[
              { num: '8', suffix: '', label: 'Subsidiaries', Icon: Building2 },
              { num: '7', suffix: '', label: 'Strategic Sectors', Icon: Target },
              { num: '15', suffix: '+', label: 'Years of Experience', Icon: Clock },
              { num: '2', suffix: '+', label: 'Countries of Operation', Icon: Globe },
            ].map(({ num, suffix, label, Icon }, i) => (
              <div className="hstat-row reveal" key={label} style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="hstat-row__icon" aria-hidden="true">
                  <Icon size={32} strokeWidth={1.5} color="#F0F6FF" />
                </div>
                <strong data-count={num} data-suffix={suffix}>{num}{suffix}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark home-story" ref={storyRef}>
        <div className="container">
          <div className="section-head center">
            <div className="badge badge--light reveal">Group Structure</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Leadership and Corporate History</h2>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              Access the full board profile and timeline in dedicated pages while keeping key context on the homepage.
            </p>
          </div>

          <div className="home-story-grid reveal-group">
            <article className="home-story-card reveal">
              <h3>Group Leadership</h3>
              <p>
                Gue Group operates under board governance. Leadership profiles are centrally managed
                at the group level for consistency across all subsidiaries.
              </p>
              <Link to="/about#leadership" className="home-story-link">
                View Leadership <Arrow />
              </Link>
            </article>

            <article className="home-story-card reveal">
              <h3>Corporate History</h3>
              <p>
                The group journey began in 2010 and evolved into a formal holding structure in 2024,
                with subsidiary expansion across Nigeria and Belgium through 2026.
              </p>
              <Link to="/about" className="home-story-link">
                View About Page <Arrow />
              </Link>
            </article>
          </div>

          <div className="home-story-actions reveal">
            <Link to="/about" className="btn btn-outline-light">
              <span className="btn-arrow">Explore About Page <Arrow /></span>
            </Link>
            <Link to="/investor-relations" className="btn btn-outline-light">
              <span className="btn-arrow">View Group Structure <Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-dark home-portfolio" id="subsidiaries" ref={portfolioRef}>
        <div className="container">
          <div className="section-head center">
            <div className="badge reveal">Subsidiary Portfolio</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Our Eight Companies</h2>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              Each subsidiary is independently incorporated, sector-focused, and operated with
              its own management while aligned under Gue Group's holding structure.
            </p>
          </div>

          <div className="portfolio-grid reveal-group">
            {featured.map((co) => (
              <article className="portfolio-card reveal" key={co.slug} style={{ '--accent': co.accentColor }}>
                <div className="portfolio-card__accent" aria-hidden="true" />
                <div className="portfolio-card__body">
                  <div className="portfolio-card__header">
                    <div className="portfolio-card__logo" aria-hidden="true">{getCountryCode(co.regCountry)}</div>
                    <div>
                      <h3>{co.name}</h3>
                      <div className="portfolio-card__meta">
                        {co.rc} · TAX ID {co.taxId} · {co.regCountry.toUpperCase()}
                      </div>
                    </div>
                  </div>

                  <p>{co.description}</p>

                  <div className="portfolio-card__tags">
                    {getPortfolioTags(co).map((tag) => (
                      <span key={`${co.slug}-${tag}`} className="portfolio-card__tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a href={co.url} target="_blank" rel="noopener noreferrer" className="portfolio-card__link">
                    Visit Website <Arrow />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="portfolio-cta reveal">
            <Link to={{ pathname: '/', hash: '#subsidiaries' }} className="btn btn-outline-light" onClick={addRipple}>
              <span className="btn-arrow">View All Subsidiaries <Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-cta-banner" ref={ctaRef}>
        <div className="container">
          <div className="home-cta-banner__inner reveal">
            <div>
              <div className="badge badge--light">Contact</div>
              <h2>Need the right subsidiary for a project?</h2>
              <p>Reach out to Gue Group and we'll connect you with the right operating company.</p>
            </div>
            <Link to="/contact" className="btn btn-accent" onClick={addRipple}>
              <span className="btn-arrow">Contact the Group <Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Home;
