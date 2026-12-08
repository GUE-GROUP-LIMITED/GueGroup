import { Link } from 'react-router-dom';
import { Building2, BarChart3, Globe, Layers, FileText, ShieldCheck, AlertTriangle, Megaphone, TrendingUp, ArrowUpRight, Plus } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/rebuilt-pages.css';
const financialHighlights = [
  { Icon: Building2, label: 'Operating Subsidiaries', value: '8',                   trend: 'Growing' },
  { Icon: Layers,    label: 'Holding Company',         value: 'Gue Group Limited',  trend: 'Structured' },
  { Icon: Globe,     label: 'Regional Presence',       value: 'Nigeria',            trend: 'Expanding' },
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


export default function InvestorRelations() {
 return <main className="gg-page rp-page rp-investors"><Navbar/>
 <header className="rp-hero gg-shell"><span className="gg-kicker">Investor relations</span><h1>Invest in ambition.<br/><em>Build lasting value.</em></h1><div className="rp-hero-bottom"><p>Explore the Group’s holding company structure, operating portfolio, and approach to equity-backed growth across Nigeria.</p><Link className="gg-text-link" to="/contact">Contact our IR team <ArrowUpRight size={18}/></Link></div></header>
 <section className="rp-invest-facts gg-shell" aria-label="Group overview">{financialHighlights.map(({label,value})=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</section>
 <section className="rp-spread gg-shell"><span className="gg-section-label">The investment case</span><div><h2>Different markets.<br/><em>Shared potential.</em></h2><div className="rp-invest-thesis">{investmentThesis.map(({title,desc})=><article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
 <section className="rp-tinted"><div className="rp-spread gg-shell"><span className="gg-section-label">Equity participation</span><div><h2>A long-term view.<br/><em>Clear expectations.</em></h2><p>Gue Group Limited is positioning equity capital toward operating businesses and platforms that can compound over time. The return profile is tied to business performance, growth in value, and the strength of the entry terms.</p><div className="rp-invest-terms">{returnProfile.map(({label,value})=><div key={label}><span>{label}</span><p>{value}</p></div>)}</div><p className="rp-invest-note">Target ROI or IRR ranges should be discussed against the specific equity instrument, valuation, and timeline. Returns are not guaranteed. Equity participation is currently structured at up to 20% per investor, subject to transaction terms and approvals.</p><Link to="/contact" className="gg-text-link">Discuss investment terms <ArrowUpRight size={18}/></Link></div></div></section>
 <section className="rp-section gg-shell"><div className="rp-section-head"><span className="gg-section-label">Portfolio exposure</span><h2>One group.<br/><em>Multiple opportunities.</em></h2></div><div className="rp-pillars">{portfolioExamples.map(({name,desc})=><article key={name}><h3>{name}</h3><p>{desc}</p></article>)}</div><div className="rp-invest-actions"><Link className="gg-text-link" to="/businesses">Explore all eight businesses <ArrowUpRight size={18}/></Link><Link className="gg-text-link" to="/sectors">Explore sector coverage <ArrowUpRight size={18}/></Link></div></section>
 <section className="rp-project-band"><div className="gg-shell rp-invest-report"><div><span className="gg-section-label">Investor resources</span><h2>Make an informed<br/>next move.</h2><p>Annual and interim financial reports, quarterly statements, corporate summaries, and investor documentation are available upon request.</p></div><div className="rp-invest-docs"><Link to="/contact"><FileText size={24}/><span>Request investor deck</span><ArrowUpRight size={22}/></Link><Link to="/contact"><BarChart3 size={24}/><span>Request financial reports</span><ArrowUpRight size={22}/></Link></div></div></section>
 <section className="rp-spread gg-shell"><span className="gg-section-label">Corporate governance</span><div><h2>Accountable leadership.<br/><em>Responsible direction.</em></h2><div className="rp-invest-governance">{governance.map(({Icon,title,desc})=><details key={title}><summary><Icon size={20}/><span>{title}</span><Plus className="rp-disclosure-icon" size={20}/></summary><div><p>{desc}</p><Link className="gg-text-link" to={title==='Board of Directors'?'/about#leadership':'/contact'}>{title==='Board of Directors'?'Meet our board':'Request information'} <ArrowUpRight size={16}/></Link></div></details>)}</div></div></section>
 <section className="rp-tinted"><div className="gg-shell rp-spread"><span className="gg-section-label">Stay connected</span><div><h2>Start the<br/><em>conversation.</em></h2><p>For investor enquiries, media requests, or corporate information, reach our Investor Relations team.</p><div className="rp-invest-actions"><a className="gg-text-link" href="mailto:ir@guegroup.com">ir@guegroup.com <ArrowUpRight size={18}/></a><a className="gg-text-link" href="tel:+2349041157068">+234 904 115 7068 <ArrowUpRight size={18}/></a></div><p>Suite 19, Paper House & Office Suites, No. 14 Balewa Crescent, High Level, Makurdi, Benue State, Nigeria</p><p className="rp-invest-note">Corporate announcements and stakeholder updates will be available here as they are published.</p></div></div></section>
 <Footer/></main>;
}
