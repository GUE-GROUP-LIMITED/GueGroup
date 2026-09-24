import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, BarChart3, Globe, Layers,
  FileText, ShieldCheck, AlertTriangle, Megaphone,
  Mail, Phone, MapPin, ArrowRight, TrendingUp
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
  { Icon: Building2, label: 'Operating Subsidiaries', value: '9',                   trend: 'Growing' },
  { Icon: Layers,    label: 'Holding Company',         value: 'Gue Group Limited',  trend: 'Structured' },
  { Icon: Globe,     label: 'Regional Presence',       value: 'Nigeria & Belgium',  trend: 'Expanding' },
  { Icon: TrendingUp,label: 'Strategic Themes',        value: '4',                  trend: 'Scaling' },
];

const portfolioExamples = [
  {
    name: 'Digital Systems and Cybersecurity',
    desc: 'Enterprise IT, cloud engineering, and security capabilities supporting public and private sector clients.'
  },
  {
    name: 'Engineering, Mobility, and Infrastructure',
    desc: 'Operating exposure to transport, technical services, and industrial infrastructure development.'
  },
  {
    name: 'Education and Smart Agriculture',
    desc: 'Workforce development and agri-linked platforms supporting long-term productivity and market expansion.'
  },
];

const governance = [
  { Icon: ShieldCheck,   title: 'Board of Directors',         desc: 'Experienced leadership guiding strategic decisions and stakeholder interests.' },
  { Icon: FileText,      title: 'Corporate Policies',         desc: 'Review our governance policies, code of conduct, and compliance frameworks.' },
  { Icon: AlertTriangle, title: 'Risk Management',            desc: 'Understanding our risk mitigation strategies and compliance programs.' },
  { Icon: Megaphone,     title: 'Stakeholder Communications', desc: 'Access our corporate announcements and stakeholder updates.' },
];

const investmentThesis = [
  {
    title: 'Large addressable market',
    desc: 'Nigeria’s population, industrial demand, and infrastructure gaps create room for scalable operating businesses with strong local relevance.'
  },
  {
    title: 'Diversified operating portfolio',
    desc: 'Investors gain exposure to multiple sectors, which helps spread risk across digital systems, mobility, engineering, real estate, manufacturing, education, and agriculture.'
  },
  {
    title: 'Equity participation',
    desc: 'The Group is open to equity-backed growth capital, allowing investors to participate in upside as the portfolio expands and matures.'
  },
  {
    title: 'Long-term value creation',
    desc: 'Returns are intended to come from operating performance, portfolio growth, and capital appreciation rather than short-term speculation.'
  },
];

const returnProfile = [
  {
    label: 'Maximum equity allocation',
    value: 'Up to 20% equity per investor, subject to transaction terms and approvals',
  },
  {
    label: 'Primary return driver',
    value: 'Equity upside from operating growth and valuation uplift',
  },
  {
    label: 'Return horizon',
    value: 'Medium to long term, depending on the investment instrument and entry point',
  },
  {
    label: 'ROI expectation',
    value: 'Deal-specific and negotiated with investors; no guaranteed returns are presented on this page',
  },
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
              Gue Group Limited investor thesis and equity opportunity
            </h1>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              Transparent information about the Group’s holding-company structure, portfolio of
              operating companies, and the equity story behind future growth.
            </p>
            <div className="ir-hero__chips reveal" style={{ transitionDelay: '200ms' }}>
              <span>Up to 20% Equity Participation</span>
              <span>9 Operating Companies</span>
              <span>Nigeria &amp; Belgium</span>
            </div>
            <div className="ir-hero__actions reveal" style={{ transitionDelay: '240ms' }}>
              <Link to="/contact" className="btn btn-accent" onClick={addRipple}>
                <span className="btn-arrow">Contact IR Team <ArrowRight size={16} /></span>
              </Link>
              <Link to="/contact" className="btn btn-outline-light" onClick={addRipple}>
                <span className="btn-arrow">Request Investor Deck <FileText size={16} /></span>
              </Link>
            </div>
          </div>
          <div className="ir-hero__visual reveal-right">
            <HeroCollage 
              images={['/img/Managewithengineer.jpeg', '/img/staff.jpeg', '/img/managerandstaff.jpeg']} 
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
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Group Overview</h2>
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
              <div className="badge reveal">Why Invest</div>
              <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Why the Market Case Matters</h2>
            </div>

            <div className="ir-thesis-grid reveal-group">
              {investmentThesis.map(({ title, desc }) => (
                <article className="ir-thesis-card reveal" key={title}>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="ir-section">
            <div className="section-head">
              <div className="badge reveal">Return Profile</div>
              <h2 className="reveal" style={{ transitionDelay: '80ms' }}>What Investors Can Expect</h2>
            </div>

            <div className="ir-return-panel reveal">
              <p>
                Gue Group Limited is positioning equity capital toward operating businesses and platforms
                that can compound over time. That means the return profile is tied to business performance,
                growth in value, and the strength of the entry terms.
              </p>
              <div className="ir-return-grid">
                {returnProfile.map(({ label, value }) => (
                  <div className="ir-return-item" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
              <p className="ir-return-note">
                If you want a target ROI or IRR range, it should be discussed against the specific equity
                instrument, valuation, and timeline. This page intentionally avoids presenting guaranteed returns,
                and equity participation is currently structured at up to 20% per investor.
              </p>
            </div>
          </div>

          <div className="ir-section">
            <div className="section-head">
              <div className="badge reveal">Portfolio</div>
              <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Portfolio Exposure Snapshot</h2>
            </div>

            <div className="ir-structure-node reveal">
              <Building2 size={20} strokeWidth={1.5} />
              <span>Holding Company</span>
              <strong>Gue Group Limited</strong>
            </div>

            <div className="ir-exposure-grid reveal-group">
              <div className="ir-exposure-card reveal">
                <span>Operating companies</span>
                <strong>9</strong>
              </div>
              <div className="ir-exposure-card reveal">
                <span>Strategic sectors</span>
                <strong>8</strong>
              </div>
              <div className="ir-exposure-card reveal">
                <span>Countries of operation</span>
                <strong>2</strong>
              </div>
              <div className="ir-exposure-card reveal">
                <span>Investment posture</span>
                <strong>Equity growth capital</strong>
              </div>
            </div>

            <div className="ir-thesis-grid reveal-group">
              {portfolioExamples.map(({ name, desc }) => (
                <article className="ir-thesis-card reveal" key={name}>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>

            <div className="ir-portfolio-links reveal">
              <Link to="/#subsidiaries" className="btn btn-outline-light">
                <span className="btn-arrow">View full group structure</span>
              </Link>
              <Link to="/sectors" className="btn btn-outline-light">
                <span className="btn-arrow">Explore sector coverage</span>
              </Link>
            </div>
          </div>

          {/* ─── Financial Reports ─────────────────── */}
          <div className="ir-section ir-reports reveal">
            <div className="badge">Financial Reports</div>
            <h2>Annual &amp; Interim Reports</h2>
            <p>Financial reports and corporate summaries are available upon request.</p>
            <p>For access to financial reports, quarterly statements, and investor documentation, please contact the Investor Relations team.</p>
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
                  { Icon: MapPin, label: 'Office', value: 'Suite 19, Paper House & Office Suites, No. 14 Balewa Crescent, High Level, Makurdi, Benue State, Nigeria' },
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
