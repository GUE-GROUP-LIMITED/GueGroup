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
  { Icon: Shield,        title: 'Technology',       subtitle: 'Cybersecurity, IT Support and CBT Services',   image: '/img/img%20(3).jpg', imageAlt: 'Digital systems team', summary: 'Gue Cyber provides IT support, cybersecurity awareness and training, computer-based testing, and related digital services.', services: ['IT Support and System Maintenance', 'Cybersecurity Awareness Training', 'CBT Testing Services', 'Printing and Digital Services'], subsidiarySlug: 'gue-cyber', companyLabel: 'Gue Cyber Limited' },
  { Icon: Truck,         title: 'Mobility',          subtitle: 'Electric Vehicles, Fleet and Smart Movement', image: '/img/img%20(2).jpg', imageAlt: 'Mobility operations', summary: 'Gue Mobility provides electric-vehicle solutions, vehicle refurbishment and assembly, fleet services, logistics, and smart mobility systems.', services: ['Electric Vehicle Solutions', 'Vehicle Refurbishment and Assembly', 'Fleet Management', 'Logistics and Smart Mobility Systems'], subsidiarySlug: 'gue-mobility', companyLabel: 'Gue Mobility Limited' },
  { Icon: Wrench,        title: 'Engineering',       subtitle: 'Software Engineering, AI and Cloud',           image: '/img/img%20(1).jpg', imageAlt: 'Engineering team', summary: 'GUE Engineering develops software and SaaS products, builds AI-powered automation, and delivers DevOps, cloud engineering, and technology training.', services: ['Custom Software Development', 'AI-Powered Workflow Automation', 'SaaS and Open-Source Solutions', 'DevOps and Cloud Engineering'], subsidiarySlug: 'gue-engineering', companyLabel: 'Gue Engineering Limited' },
  { Icon: Building,      title: 'Real Estate',       subtitle: 'Property Marketing, Development and Management', image: '/img/hero.png', imageAlt: 'Real estate development', summary: 'Gue Realty supports property marketing, investment, development, appraisal, and asset management for residential and commercial real estate.', services: ['Real Estate Marketing and Sales', 'Property Investment', 'Residential and Commercial Development', 'Appraisal and Asset Management'], subsidiarySlug: 'gue-realty', companyLabel: 'Gue Realty Limited' },
  { Icon: Factory,       title: 'Manufacturing',     subtitle: 'Consumer Goods Production and Packaging',      image: '/img/img%20(5).jpg', imageAlt: 'Manufacturing', summary: 'Gue Industrial Parks focuses on manufacturing, processing, and packaging consumer goods, food products, and animal feeds.', services: ['Household Consumer Goods', 'Baby and Adult Food Products', 'Animal Feeds', 'Contract Manufacturing and Packaging'], subsidiarySlug: 'gue-industrial-parks', websiteUrl: 'https://ind.guegroup.com', companyLabel: 'Gue Industrial Parks Ltd' },
  { Icon: GraduationCap, title: 'Education',         subtitle: 'Skills Training, Digital Learning and Education Management', image: '/img/img%20(4).jpg', imageAlt: 'Training', summary: 'Gue Educational manages education and skills initiatives, including its Skills Training Center, which offers five NBTE-approved trades, alongside digital learning and workforce development.', services: ['Skills Training Center — Five NBTE-Approved Trades', 'Technical and Vocational Training', 'Digital Learning and LMS', 'School Management and Workforce Development'], subsidiarySlug: 'gue-educational', companyLabel: 'Gue Educational Limited' },
  { Icon: Sprout,        title: 'Smart Agriculture', subtitle: 'Crop Production, Livestock and Aquaculture',  image: '/img/img%20(1).jpg', imageAlt: 'Agriculture', summary: 'Gue Smart Farming combines crop production, livestock, aquaculture, smart farming technology, agricultural processing, and export.', services: ['Crop Production', 'Livestock Farming', 'Aquaculture', 'Processing, Packaging and Export'], subsidiarySlug: 'gue-smart-farming', companyLabel: 'Gue Smart Farming Ltd' },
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
            Each one is designed to create value through focused operating capabilities across Nigeria.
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
                <strong>8</strong>
                <span>Active subsidiaries</span>
              </div>
              <div className="sectors-lead__stat">
                <strong>8</strong>
                <span>Operating sectors</span>
              </div>
              <div className="sectors-lead__stat">
                <strong>1</strong>
                <span>Country of operation</span>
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
