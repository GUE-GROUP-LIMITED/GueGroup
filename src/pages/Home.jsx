import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, TrendingUp, Handshake, ArrowRight, Building2, Shield, Truck, Home as HomeIcon, Factory, GraduationCap, Sprout } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import MarqueeTicker from '../components/ui/MarqueeTicker';
import useTypewriter from '../hooks/useTypewriter';
import useParallax from '../hooks/useParallax';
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
  /* Typewriter on hero subtitle */
  const typed = useTypewriter(
    ['Integrated. Multi-sector. Built for scale.', 'Governance. Capital. Growth.', 'Africa\'s Holding Company of the Future.'],
    { typeSpeed: 65, deleteSpeed: 30, pauseTime: 2400 }
  );

  /* Parallax on hero image panel */
  const parallaxImg = useParallax(0.25);

  /* Scroll reveal groups */
  const heroReveal    = useRevealChildren('.reveal');
  const overviewRef   = useRevealChildren('.reveal');
  const modelRef      = useRevealChildren('.reveal');
  const portfolioRef  = useRevealChildren('.reveal');
  const insightsRef   = useRevealChildren('.reveal');

  /* Stats counter animation */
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
          if (start >= end) { target.textContent = end + (target.dataset.suffix || ''); clearInterval(timer); }
          else target.textContent = start + (target.dataset.suffix || '');
        }, 35);
        obs.unobserve(target);
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const featured = companies.slice(0, 6);

  return (
    <main className="home-page">
      <Navbar />

      {/* ═══ HERO ═══════════════════════════════════ */}
      <section className="home-hero" ref={heroReveal}>
        <div className="home-hero__bg-shape" aria-hidden="true" />
        <div className="home-hero__dots" aria-hidden="true" />

        <div className="container home-hero__inner">
          {/* Left copy */}
          <div className="home-hero__copy">
            <div className="badge reveal" style={{ transitionDelay: '0ms' }}>
              Holding Company
            </div>

            <h1 className="home-hero__title reveal" style={{ transitionDelay: '80ms' }}>
              Gue Group<br />
              <span className="home-hero__title-line">Limited</span>
            </h1>

            <p className="home-hero__typed reveal" style={{ transitionDelay: '160ms' }} aria-live="polite">
              {typed}<span className="cursor" aria-hidden="true">|</span>
            </p>

            <p className="home-hero__desc reveal" style={{ transitionDelay: '240ms' }}>
              A holding company with a structured portfolio of subsidiaries across technology,
              engineering, mobility, real estate, infrastructure, education, and smart agriculture.
            </p>

            <div className="home-hero__actions reveal" style={{ transitionDelay: '320ms' }}>
              <Link to="/subsidiaries" className="btn btn-primary" onClick={addRipple}>
                <span className="btn-arrow">View Subsidiaries <Arrow /></span>
              </Link>
              <Link to="/investor-relations" className="btn btn-outline">
                Corporate Structure
              </Link>
            </div>

            {/* Stats */}
            <div className="home-hero__stats reveal" style={{ transitionDelay: '400ms' }}>
              <div className="hstat">
                <strong data-count="7" data-suffix="">7</strong>
                <span>Subsidiaries</span>
              </div>
              <div className="hstat">
                <strong data-count="7" data-suffix="">7</strong>
                <span>Strategic Sectors</span>
              </div>
              <div className="hstat">
                <strong>2024</strong>
                <span>Incorporated</span>
              </div>
              <div className="hstat">
                <strong data-count="15" data-suffix="+">15+</strong>
                <span>Years Experience</span>
              </div>
            </div>
          </div>

          {/* Right image collage */}
          <div className="home-hero__visual reveal-right" ref={parallaxImg} style={{ transitionDelay: '160ms' }}>
            <div className="hero-collage">
              <div className="hero-collage__main">
                <img src="/img/hero.png" alt="Gue Group headquarters" loading="eager" />
              </div>
              <div className="hero-collage__side">
                <div className="hero-collage__img2">
                  <img src="/img/staff.png" alt="Gue Group team" loading="eager" />
                </div>
                <div className="hero-collage__badge">
                  <span className="badge-num">7+</span>
                  <span className="badge-sub">Sectors</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TICKER ══════════════════════════════════ */}
      <MarqueeTicker />

      {/* ═══ OVERVIEW ════════════════════════════════ */}
      <section className="section home-overview" id="about" ref={overviewRef}>
        <div className="container">
          <div className="home-overview__inner">
            {/* Left: images */}
            <div className="home-overview__images reveal-left">
              <div className="overview-img-stack">
                <img src="/img/hero.png" alt="Gue Group operations" loading="lazy" className="ov-img1" />
                <img src="/img/staff.png" alt="Gue Group leadership" loading="lazy" className="ov-img2" />
                <div className="ov-float-card">
                  <span className="ov-float-num" data-count="7" data-suffix="+">7+</span>
                  <span className="ov-float-label">Operating Companies</span>
                </div>
              </div>
            </div>

            {/* Right: copy + pillars */}
            <div className="home-overview__content">
              <div className="badge reveal">About the Group</div>
              <h2 className="reveal" style={{ transitionDelay: '80ms' }}>
                Why Gue Group is structured as a holding company
              </h2>
              <p className="reveal" style={{ transitionDelay: '160ms' }}>
                A holding-company model allows the group to create value through ownership,
                governance, and portfolio management rather than a single operating business.
                Each subsidiary retains operational independence while the group provides
                capital, oversight, and strategic direction.
              </p>

              <div className="overview-pillars reveal-group" style={{ transitionDelay: '240ms' }}>
                {[
                  { label: 'Governance', value: 90, desc: 'Centralized leadership sets direction, standards, and capital priorities.' },
                  { label: 'Portfolio Growth', value: 78, desc: 'Each subsidiary scales independently while aligned to group strategy.' },
                  { label: 'Risk Balance', value: 85, desc: 'Multiple sectors spread opportunity and reduce single-market reliance.' },
                ].map(({ label, value, desc }) => (
                  <div className="pillar reveal" key={label}>
                    <div className="pillar__header">
                      <span>{label}</span>
                      <span>{value}%</span>
                    </div>
                    <div className="pillar__bar">
                      <div className="pillar__fill" style={{ '--target': `${value}%` }} />
                    </div>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>

              <Link to="/about" className="btn btn-primary reveal" style={{ transitionDelay: '360ms' }} onClick={addRipple}>
                <span className="btn-arrow">About the Group <Arrow /></span>
              </Link>
            </div>
          </div>

          {/* Stats row */}
          <div className="home-stats reveal-group">
            {[
              { num: '7',  suffix: '',  label: 'Subsidiaries' },
              { num: '7',  suffix: '',  label: 'Strategic Sectors' },
              { num: '15', suffix: '+', label: 'Years of Experience' },
              { num: '2',  suffix: '+', label: 'Countries of Operation' },
            ].map(({ num, suffix, label }, i) => (
              <div className="hstat-row reveal" key={label} style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="hstat-row__arrow" aria-hidden="true">
                  <Arrow />
                </div>
                <strong data-count={num} data-suffix={suffix}>{num}{suffix}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ OPERATING MODEL ══════════════════════════ */}
      <section className="section section-dark home-model" ref={modelRef}>
        <div className="container">
          <div className="home-model__head">
            <div>
              <div className="badge badge--light">Operating Model</div>
              <h2 className="reveal" style={{ transitionDelay: '80ms' }}>How the holding company creates value</h2>
            </div>
            <Link to="/investor-relations" className="btn btn-outline-light reveal" style={{ transitionDelay: '80ms' }}>
              <span className="btn-arrow">Full Structure <Arrow /></span>
            </Link>
          </div>

          <div className="home-model__grid reveal-group">
            {[
              { n: '01', title: 'Capital Allocation', body: 'We direct resources to subsidiaries and opportunities with the strongest long-term potential.' },
              { n: '02', title: 'Shared Oversight', body: 'Group-level oversight supports discipline, consistency, and clear reporting across subsidiaries.' },
              { n: '03', title: 'Strategic Expansion', body: 'New platforms can be added as the group expands into adjacent markets and sectors.' },
              { n: '04', title: 'Operational Independence', body: 'Subsidiaries retain focus on their industries while benefiting from the holding structure.' },
            ].map(({ n, title, body }) => (
              <div className="model-card card reveal" key={n}>
                <span className="model-card__num">{n}</span>
                <h3>{title}</h3>
                <p>{body}</p>
                <div className="model-card__accent" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PORTFOLIO ════════════════════════════════ */}
      <section className="section section-light home-portfolio" ref={portfolioRef}>
        <div className="container">
          <div className="section-head center">
            <div className="badge reveal">Subsidiary Portfolio</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Our operating companies</h2>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              Each subsidiary focuses on its own operational growth within a defined sector.
            </p>
          </div>

          <div className="portfolio-grid reveal-group">
            {featured.map((co) => (
              <article className="portfolio-card card reveal" key={co.slug}>
                <div className="portfolio-card__img">
                  <img src={co.image} alt={co.imageAlt} loading="lazy" />
                  <span className="portfolio-card__cat">{co.category}</span>
                </div>
                <div className="portfolio-card__body">
                  <h3>{co.name}</h3>
                  <p>{co.tagline}</p>
                  <a href={co.url} target="_blank" rel="noopener noreferrer" className="portfolio-card__link">
                    <span className="btn-arrow">Visit Website <Arrow /></span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="portfolio-cta reveal">
            <Link to="/subsidiaries" className="btn btn-primary" onClick={addRipple}>
              <span className="btn-arrow">View All Subsidiaries <Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ STRATEGIC VIEW ═══════════════════════════ */}
      <section className="section home-insights" ref={insightsRef}>
        <div className="container">
          <div className="section-head center">
            <div className="badge reveal">Strategic View</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>What investors &amp; partners should know</h2>
          </div>

          <div className="insights-grid reveal-group">
            {[
              { Icon: Landmark,    title: 'Built for structure', body: 'The group is designed to keep ownership, control, and operating execution clearly separated.' },
              { Icon: TrendingUp,  title: 'Built for expansion', body: 'Each subsidiary adds depth while broadening the group\'s sector coverage.' },
              { Icon: Handshake,   title: 'Built for credibility', body: 'The clear holding-company model makes the structure easier to understand for partners and investors.' },
            ].map(({ Icon, title, body }, i) => (
              <div className={`insight-card${i === 1 ? ' insight-card--featured' : ''} reveal`} key={title}>
                <div className="insight-card__icon" aria-hidden="true">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══════════════════════════════ */}
      <section className="home-cta-banner">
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
