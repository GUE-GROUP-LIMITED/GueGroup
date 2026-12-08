import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/rebuilt-pages.css';

const pillars=[
 ['Environmental','Responsible industrial development','We integrate sustainable engineering practices and resource-efficient operations across our sectors and operating companies.','Resource efficiency','Cleaner operations, reduced waste, and better use of energy and materials.'],
 ['Social','People and community impact','We create local jobs, support technical training, and partner with communities where we operate.','Workforce and safety','Safe workplaces, capability development, and inclusive growth across the Group.'],
 ['Governance','Ethical and transparent operations','We uphold strong governance standards, compliance frameworks, and accountable decision-making.','Governance and compliance','Transparent reporting, ethical conduct, and accountable leadership.']
];
export default function Sustainability() {
 return <main className="gg-page rp-page"><Navbar/><header className="rp-hero gg-shell"><span className="gg-kicker">Sustainability</span><h1>Growth with<br/><em>the future in mind.</em></h1><div className="rp-hero-bottom"><p>Responsible growth connects how we build businesses, develop people, and work with the communities around us.</p><a href="#priorities" className="gg-text-link">Our priorities <ArrowUpRight size={18}/></a></div></header>
 <section className="rp-sustain-banner"><div className="gg-shell"><span className="gg-section-label">Across the group</span><h2>A shared responsibility.<br/><em>A lasting commitment.</em></h2><p>Sustainability is part of how each business is structured, governed, and scaled across Nigeria.</p></div></section>
 <section className="gg-shell rp-section" id="priorities"><div className="rp-section-head"><span className="gg-section-label">Our framework</span><h2>Three priorities.<br/><em>One direction.</em></h2></div><div className="rp-pillars">{pillars.map(([label,title,text,priority,detail])=><article key={label}><span className="gg-section-label">{label}</span><h3>{title}</h3><p>{text}</p><div><h4>{priority}</h4><p>{detail}</p></div></article>)}</div></section>
 <section className="rp-tinted"><div className="gg-shell rp-spread"><span className="gg-section-label">Community value</span><div><h2>Progress means<br/><em>moving together.</em></h2><p>Local partnerships and practical impact in the markets where we operate. Our approach brings together community development, workforce training, and accountable leadership.</p><Link className="gg-text-link" to="/contact">Talk to our team <ArrowUpRight size={18}/></Link></div></div></section><Footer/></main>;
}
