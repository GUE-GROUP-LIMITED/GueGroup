import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, Truck, Wrench, Building, Factory,
  GraduationCap, Sprout, Landmark, Check, ArrowRight, ExternalLink
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import MarqueeTicker from '../components/ui/MarqueeTicker';
import { useRevealChildren } from '../hooks/useScrollReveal';
import companies from '../data/companies';
import '../css/sectors.css';

const SECTOR_ICONS = { Shield, Truck, Wrench, Building, Factory, GraduationCap, Sprout, Landmark };

const sectorItems = [
  { Icon: Shield,        title: 'Technology',       subtitle: 'Digital Systems and Cyber Infrastructure',    image: '/img/img%20(3).jpg', imageAlt: 'Digital systems team', summary: 'We design secure digital foundations with AI systems, cybersecurity, cloud engineering, and enterprise IT support.', services: ['Artificial Intelligence Systems', 'Cybersecurity Solutions', 'Cloud and DevOps Engineering', 'Enterprise IT Consulting'], subsidiarySlug: 'gue-cyber', companyLabel: 'Gue Cyber Limited' },
  { Icon: Truck,         title: 'Mobility',          subtitle: 'Fleet, Transport and Smart Movement',         image: '/img/img%20(2).jpg', imageAlt: 'Mobility operations', summary: 'We develop mobility solutions that improve fleet efficiency, transport operations, and movement of goods and people.', services: ['Fleet Management', 'Vehicle Refurbishment', 'Commercial Transport Solutions', 'Smart Mobility Systems'], subsidiarySlug: 'gue-mobility', companyLabel: 'Gue Mobility Limited' },
  { Icon: Wrench,        title: 'Engineering',       subtitle: 'Technical Services and Industrial Execution',  image: '/img/img%20(1).jpg', imageAlt: 'Engineering team', summary: 'We deliver engineering services that support infrastructure delivery, technical procurement, and industrial reliability.', services: ['Industrial Engineering Services', 'Process Optimization', 'Plant Setup Support', 'Technical Procurement'], subsidiarySlug: 'gue-engineering', companyLabel: 'Gue Engineering Limited' },
  { Icon: Building,      title: 'Real Estate',       subtitle: 'Land Development and Built Assets',           image: '/img/hero.png',       imageAlt: 'Real estate development', summary: 'We create value through industrial real estate, property development, and logistics-ready land strategies.', services: ['Industrial Real Estate Development', 'Property Asset Management', 'Strategic Land Development', 'Commercial Infrastructure'], subsidiarySlug: 'gue-realty', companyLabel: 'Gue Realty Limited' },
  { Icon: Factory,       title: 'Manufacturing',     subtitle: 'Production Systems and Industrial Output',     image: '/img/img%20(5).jpg', imageAlt: 'Manufacturing', summary: 'We support manufacturing with production systems, fabrication capability, and industrial supply chain support.', services: ['Production Systems', 'Equipment Fabrication', 'Industrial Supply', 'Manufacturing Support'], subsidiarySlug: 'gue-industrial-parks', websiteUrl: 'https://www.gueindustries.com/', companyLabel: 'Gue Industrial Parks Ltd' },
  { Icon: GraduationCap, title: 'Education',         subtitle: 'Workforce Development and Technical Training', image: '/img/img%20(4).jpg', imageAlt: 'Training', summary: 'We build education pathways that strengthen technical skills, digital literacy, and long-term workforce readiness.', services: ['Technical Training', 'Workforce Upskilling', 'STEM Education Initiatives', 'Capacity Development'], subsidiarySlug: 'gue-educational', companyLabel: 'Gue Educational Limited' },
  { Icon: Sprout,        title: 'Smart Agriculture', subtitle: 'Agro-Industrial Value Chains',                image: '/img/img%20(1).jpg', imageAlt: 'Agriculture', summary: 'We operate integrated farming systems across poultry, goat and cattle rearing, fish farming, and agricultural input supply.', services: ['Poultry Production (Chicken)', 'Goat and Cattle Farming', 'Fish Farming and Aquaculture', 'Agricultural Inputs Supply'], subsidiarySlug: 'gue-smart-farming', companyLabel: 'Gue Smart Farming Ltd' },
  { Icon: Landmark,      title: 'Financial Inclusion', subtitle: 'Agency Banking and Business Advisory',        image: '/img/img%20(4).jpg', imageAlt: 'Financial inclusion and business advisory', summary: 'We expand access to financial services in rural communities through UBA Moni agency banking and practical business advisory support.', services: ['UBA Moni Aggregator Services', 'Agent Network Oversight', 'Rural Financial Inclusion', 'Business Advisory Services'], subsidiarySlug: 'gue-moni', companyLabel: 'GUEMONI LIMITED' },
];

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

const Sectors = () => {
  const heroRef    = useRevealChildren('.reveal');
  const gridRef    = useRevealChildren('.reveal');

  return (
    <main className="sectors-page">
      <Navbar />

      {/* ─── Hero ─────────────────────────────────── */}
      <section className="page-hero sectors-hero" ref={heroRef}>
        <div className="container sectors-hero__inner">
          <div className="badge badge--light reveal">Holding Company Portfolio</div>
          <h1 className="reveal" style={{ transitionDelay: '80ms' }}>
            Our <span style={{ color: 'var(--c-accent)' }}>8 Operating Sectors</span>
          </h1>
          <p className="reveal" style={{ transitionDelay: '160ms' }}>
            These sectors are the operating platforms inside Gue Group's holding-company structure.
            Each one is designed to create value through focused operating capabilities across Nigeria and Belgium.
          </p>

          {/* Sector icon grid */}
          <div className="sectors-hero__icons reveal" style={{ transitionDelay: '240ms' }}>
            {sectorItems.map(({ Icon, title }) => (
              <div className="sectors-hero__icon-item" key={title}>
                <Icon size={22} strokeWidth={1.5} />
                <span>{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section sectors-lead">
        <div className="container">
          <div className="sectors-lead__inner reveal">
            <div className="sectors-lead__copy">
              <div className="badge">Group framework</div>
              <h2>Operating sectors built around the holding company</h2>
              <p>
                Gue Group organizes each subsidiary around a focused operating model so the Group can
                scale capability, governance, and execution without losing sector clarity.
              </p>
            </div>

            <div className="sectors-lead__stats" aria-label="Group sector highlights">
              <div className="sectors-lead__stat">
                <strong>9</strong>
                <span>Active subsidiaries</span>
              </div>
              <div className="sectors-lead__stat">
                <strong>8</strong>
                <span>Operating sectors</span>
              </div>
              <div className="sectors-lead__stat">
                <strong>2</strong>
                <span>Countries of operation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeTicker />

      {/* ─── Sectors grid ─────────────────────────── */}
      <section className="section sectors-content" ref={gridRef}>
        <div className="container">
          <div className="sectors-grid">
            {sectorItems.map((sector, i) => {
              const company = companies.find((c) => c.slug === sector.subsidiarySlug) || companies[0];
              const isEven = i % 2 === 0;
              return (
                <article className={`sector-card reveal${isEven ? '' : ' sector-card--alt'}`} key={sector.title}>
                  <div className="sector-card__img">
                    <img src={sector.image} alt={sector.imageAlt} loading="lazy" />
                    <div className="sector-card__img-overlay" />
                    <div className="sector-card__icon-badge">
                      <sector.Icon size={20} strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="sector-card__body">
                    <span className="sector-card__num">0{i + 1}</span>
                    <h2>{sector.title}</h2>
                    <p className="sector-card__sub">{sector.subtitle}</p>
                    <p>{sector.summary}</p>
                    <ul className="sector-card__services">
                      {sector.services.map((svc) => (
                        <li key={svc}>
                          <Check size={14} color="var(--c-accent)" />
                          {svc}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={sector.websiteUrl || company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      onClick={addRipple}
                    >
                      <span className="btn-arrow">
                        Visit {sector.companyLabel} <ExternalLink size={14} />
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* CTA */}
          <div className="sectors-cta reveal">
            <div className="sectors-cta__inner">
              <div>
                <div className="badge badge--light">Get In Touch</div>
                <h3>Need the right subsidiary for a project?</h3>
                <p>Visit the subsidiary websites in the footer to explore each company directly.</p>
              </div>
              <div className="sectors-cta__actions">
                <Link to="/contact" className="btn btn-accent" onClick={addRipple}>
                  <span className="btn-arrow">Contact Us <ArrowRight size={16} /></span>
                </Link>
                <Link to="/investor-relations" className="btn btn-outline-light">
                  Corporate Structure
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Sectors;
