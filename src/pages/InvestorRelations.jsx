import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, BarChart3, Globe, Layers,
  FileText, ShieldCheck, AlertTriangle, Megaphone,
  Mail, Phone, MapPin, ArrowRight, ExternalLink, TrendingUp
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroCollage from '../components/home/HeroCollage';
import { useRevealChildren } from '../hooks/useScrollReveal';
import '../css/investor-relations.css';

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

const financialHighlights = [
  { Icon: Building2, label: 'Operating Subsidiaries', value: '7',                   trend: 'Growing' },
  { Icon: Layers,    label: 'Holding Company',         value: 'Gue Group Limited',  trend: 'Structured' },
  { Icon: Globe,     label: 'Regional Presence',       value: 'Africa & Global',    trend: 'Expanding' },
  { Icon: TrendingUp,label: 'Strategic Themes',        value: '4',                  trend: 'Scaling' },
];

const subsidiaries = [
  { name: 'Gue Cyber Limited',        sector: 'Cybersecurity & Digital Systems',    focus: 'AI Systems, Cybersecurity, Cloud Engineering, Enterprise IT',      url: 'https://guecyber.com' },
  { name: 'Gue Engineering Limited',  sector: 'Engineering & Mobility',             focus: 'Automotive Engineering, Vehicle Refurbishment, Industrial Services', url: 'https://www.gueengineering.com/' },
  { name: 'Gue Mobility Limited',     sector: 'Mobility & Transport',               focus: 'Fleet Platforms, Commercial Transport, Smart Mobility Solutions',    url: 'https://www.guegroup.com/' },
  { name: 'Gue Realty Limited',       sector: 'Real Estate & Infrastructure',       focus: 'Industrial Real Estate, Property Investment, Logistics Infrastructure', url: 'https://www.guerealty.com/' },
  { name: 'Gue Industrial Parks Ltd', sector: 'Industrial Infrastructure',          focus: 'Industrial Parks, Manufacturing Clusters, Distribution Infrastructure', url: 'https://www.gueindustries.com/' },
  { name: 'Gue Educational Limited',  sector: 'Education & Workforce Development',  focus: 'Technical Training, Workforce Upskilling, STEM Initiatives',        url: 'https://www.guegroup.com/' },
  { name: 'Gue Smart Farming Ltd',    sector: 'Smart Agriculture',                  focus: 'Smart Farming Systems, Agro-Industrial Support, Farm Infrastructure', url: 'https://www.guegroup.com/' },
];

const governance = [
  { Icon: ShieldCheck,   title: 'Board of Directors',         desc: 'Experienced leadership guiding strategic decisions and stakeholder interests.' },
  { Icon: FileText,      title: 'Corporate Policies',         desc: 'Review our governance policies, code of conduct, and compliance frameworks.' },
  { Icon: AlertTriangle, title: 'Risk Management',            desc: 'Understanding our risk mitigation strategies and compliance programs.' },
  { Icon: Megaphone,     title: 'Stakeholder Communications', desc: 'Access our corporate announcements and stakeholder updates.' },
];

const InvestorRelations = () => {
  const heroRef  = useRevealChildren();
  const bodyRef  = useRevealChildren();

  return (
    <main className="ir-page">
      <Navbar />

      {/* ─── Hero ─────────────────────────────────── */}
      <section className="page-hero ir-hero" ref={heroRef}>
        <div className="container ir-hero__inner">
          <div className="ir-hero__copy">
            <div className="badge badge--light reveal">Investor Relations</div>
            <h1 className="reveal" style={{ transitionDelay: '80ms' }}>
              Gue Group Limited is a holding company
            </h1>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              Transparent information about Gue Group Limited's holding-company structure,
              portfolio subsidiaries, and strategic direction for investors and stakeholders.
            </p>
            <div className="ir-hero__actions reveal" style={{ transitionDelay: '240ms' }}>
              <Link to="/contact" className="btn btn-accent" onClick={addRipple}>
                <span className="btn-arrow">Contact IR Team <ArrowRight size={16} /></span>
              </Link>
              <a href="/GUE_Group_Investor_Deck.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                <span className="btn-arrow">Investor Deck <FileText size={16} /></span>
              </a>
            </div>
          </div>
          <div className="ir-hero__visual reveal-right">
            <HeroCollage 
              images={['/img/img (1).jpg', '/img/staff.png', '/img/hero.png']} 
              badgeText="INVESTORS • GUE GROUP • " 
              badgeCenter="IR" 
            />
          </div>
        </div>
      </section>

      <section className="section" ref={bodyRef}>
        <div className="container">

          {/* ─── Financial Highlights ─────────────── */}
          <div className="section-head">
            <div className="badge reveal">Key Metrics</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Group Highlights</h2>
          </div>

          <div className="ir-highlights reveal-group">
            {financialHighlights.map(({ Icon, label, value, trend }) => (
              <div className="ir-highlight reveal" key={label}>
                <div className="ir-highlight__icon"><Icon size={20} strokeWidth={1.5} /></div>
                <div className="ir-highlight__value">{value}</div>
                <div className="ir-highlight__label">{label}</div>
                <span className={`ir-highlight__trend ir-highlight__trend--${trend.toLowerCase()}`}>{trend}</span>
              </div>
            ))}
          </div>

          {/* ─── Corporate Structure ───────────────── */}
          <div className="ir-section">
            <div className="section-head">
              <div className="badge reveal">Portfolio</div>
              <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Group Corporate Structure</h2>
            </div>

            <div className="ir-structure-node reveal">
              <Building2 size={20} strokeWidth={1.5} />
              <span>Holding Company</span>
              <strong>Gue Group Limited</strong>
            </div>

            <div className="ir-subs-grid reveal-group">
              {subsidiaries.map((sub) => (
                <div className="ir-sub-card reveal" key={sub.name}>
                  <span className="ir-sub-card__sector">{sub.sector}</span>
                  <h3>{sub.name}</h3>
                  <p>{sub.focus}</p>
                  <a href={sub.url} target="_blank" rel="noopener noreferrer" className="ir-sub-card__link">
                    <span className="btn-arrow">Visit Website <ExternalLink size={13} /></span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Financial Reports ─────────────────── */}
          <div className="ir-section ir-reports reveal">
            <div className="badge">Financial Reports</div>
            <h2>Annual &amp; Interim Reports</h2>
            <p>Financial reports and corporate summaries are available upon request.</p>
            <p>For access to financial reports, quarterly statements, and investor documentation, please contact our Investor Relations team.</p>
            <Link to="/contact" className="btn btn-primary" onClick={addRipple}>
              <span className="btn-arrow">Request Financial Reports <ArrowRight size={16} /></span>
            </Link>
          </div>

          {/* ─── Corporate Governance ──────────────── */}
          <div className="ir-section">
            <div className="section-head">
              <div className="badge reveal">Corporate Governance</div>
              <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Board &amp; Governance</h2>
            </div>
            <div className="ir-gov-grid reveal-group">
              {governance.map(({ Icon, title, desc }) => (
                <div className="ir-gov-card reveal" key={title}>
                  <div className="ir-gov-card__icon"><Icon size={20} strokeWidth={1.5} /></div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ─── News Placeholder ──────────────────── */}
          <div className="ir-section reveal">
            <div className="badge">News &amp; Events</div>
            <h2>Latest Updates</h2>
            <div className="ir-coming-soon">
              <BarChart3 size={40} strokeWidth={1} color="var(--c-muted)" />
              <p>Latest updates and announcements will be available here soon.</p>
            </div>
          </div>

          {/* ─── IR Contact ────────────────────────── */}
          <div className="ir-contact reveal">
            <div className="ir-contact__inner">
              <h2>Investor Relations Contact</h2>
              <p>For investor inquiries, media requests, or corporate information:</p>
              <div className="ir-contact__details">
                {[
                  { Icon: Mail,   label: 'Email', value: 'ir@guegroup.com',      href: 'mailto:ir@guegroup.com' },
                  { Icon: Phone,  label: 'Phone', value: '0904 115 7068',        href: 'tel:+2349041157068' },
                  { Icon: MapPin, label: 'Office', value: 'Wannune, Benue, Nigeria' },
                ].map(({ Icon, label, value, href }) => (
                  <div className="ir-contact__item" key={label}>
                    <div className="ir-contact__icon"><Icon size={16} strokeWidth={1.5} /></div>
                    <div>
                      <span className="ir-contact__label">{label}</span>
                      {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn btn-accent" onClick={addRipple}>
                <span className="btn-arrow">Contact IR Team <ArrowRight size={16} /></span>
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
