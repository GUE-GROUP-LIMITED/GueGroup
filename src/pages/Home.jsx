import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';
import '../css/overhaul.css';

export default function Home() {
  return <main className="gg-page gg-home"><Navbar/>
    <section className="gg-hero gg-hero--editorial">
      <div className="gg-shell gg-hero__inner">
        <div className="gg-hero__copy">
          <span className="gg-kicker"><span className="gg-kicker__dot"/> NIGERIAN HOLDING COMPANY · ESTABLISHED 2024</span>
          <h1>Built to move<br/><em>what matters.</em></h1>
            <p>Eight independent companies. One shared ambition to build lasting value across the sectors shaping Nigeria’s future.</p>
            <div className="gg-actions">
              <Link className="gg-button gg-button--dark" to="/businesses">Explore our businesses <ArrowUpRight size={18}/></Link>
              <Link className="gg-text-link" to="/about">Meet the group <ArrowRight size={18}/></Link>
            </div>
        </div>
          <figure className="gg-hero__landscape">
            <img src="/img/hero.png" alt="A Gue Group real estate property with landscaped grounds" fetchPriority="high"/>
          </figure>
      </div>
    </section>
    <section className="gg-intro gg-shell"><div className="gg-section-label">THE GROUP</div><div><h2>Building beyond<br/><em>boundaries.</em></h2><p>Gue Group Limited connects ideas, people, and enterprises across technology, engineering, real estate, agriculture, manufacturing, education, mobility, and financial inclusion. Our roots reach back to an IT services enterprise founded in 2010; the holding company was formed in 2024.</p><Link className="gg-text-link" to="/about">Discover our story <ArrowUpRight size={18}/></Link></div></section>
    <section className="gg-facts"><div className="gg-shell gg-facts__grid"><div><strong>08</strong><span>Operating companies</span></div><div><strong>08</strong><span>Distinct sectors</span></div><div><strong>2010</strong><span>Entrepreneurial roots</span></div><div><strong>NG</strong><span>Home market</span></div></div></section>
    <section className="gg-business-preview gg-shell"><div className="gg-section-heading"><div><span className="gg-section-label">OUR BUSINESSES</span><h2>Different expertise.<br/><em>Shared direction.</em></h2></div><Link className="gg-text-link" to="/businesses">View all businesses <ArrowUpRight size={18}/></Link></div><div className="gg-business-preview__grid">{companies.slice(0,4).map((co)=><Link className="gg-business-tile" key={co.slug} to={`/businesses/${co.slug}`}><div className="gg-business-tile__image"><img src={co.image} alt={co.imageAlt||''} loading="lazy"/></div><div className="gg-business-tile__copy"><span>{co.category}</span><h3>{co.name}</h3><ArrowUpRight size={21}/></div></Link>)}</div></section>
    <section className="gg-feature"><div className="gg-shell gg-feature__inner"><span className="gg-section-label">THE WAY WE WORK</span><h2>Independent in expertise.<br/><em>Connected in purpose.</em></h2><p>Each business focuses on its own market while sharing the Group’s commitment to practical innovation and long-term growth.</p><Link className="gg-button gg-button--light" to="/sectors">Explore our sectors <ArrowUpRight size={18}/></Link></div></section>
    <section className="gg-paths gg-shell"><div className="gg-section-heading"><div><span className="gg-section-label">EXPLORE MORE</span><h2>Where would you<br/><em>like to go?</em></h2></div></div><div className="gg-paths__grid">{[{title:'Our projects',to:'/projects',text:'See the work taking shape across the Group.'},{title:'Sustainability',to:'/sustainability',text:'Explore our approach to responsible growth.'},{title:'Careers',to:'/careers',text:'Find your place in a growing group.'}].map((item)=><Link key={item.to} to={item.to}><h3>{item.title}</h3><p>{item.text}</p><ArrowUpRight size={22}/></Link>)}</div></section>
    <section className="gg-final-cta"><div className="gg-shell"><span className="gg-section-label">WORK WITH US</span><h2>Let’s build<br/><em>what comes next.</em></h2><Link to="/contact" className="gg-button gg-button--dark">Start a conversation <ArrowUpRight size={19}/></Link></div></section><Footer/>
  </main>;
}
