import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import companies from '../../data/companies';
import '../../css/overhaul.css';

const pages = [
  ['Home', '/'], ['About', '/about'], ['Our businesses', '/businesses'],
  ['Sectors', '/sectors'], ['Projects', '/projects'],
  ['Sustainability', '/sustainability'], ['Investors', '/investor-relations'],
  ['Careers', '/careers'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    document.body.classList.toggle('menu-is-open', open);
    const escape = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', escape);
    return () => { document.body.classList.remove('menu-is-open'); window.removeEventListener('keydown', escape); };
  }, [open]);
  return <>
    <header className="gg-header">
      <Link to="/" className="gg-wordmark" aria-label="Gue Group home"><img src="/img/logo.png" alt="" /><span>GUE <em>Group</em><small>INNOVATE · BUILD · TRANSFORM</small></span></Link>
      <div className="gg-header__right"><Link className="gg-header__contact" to="/contact">Let’s connect <ArrowUpRight size={17} /></Link><button className="gg-menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="gg-menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'} {open ? <X size={18}/> : <Menu size={18}/>}</button></div>
    </header>
    <div id="gg-menu" className={`gg-menu ${open ? 'gg-menu--open' : ''}`} aria-hidden={!open}>
      <div className="gg-menu__intro"><span className="gg-kicker">EXPLORE GUE GROUP</span><p>One group.<br/><em>Many ways forward.</em></p><span className="gg-menu__index">NIGERIA · EST. 2024</span></div>
      <nav className="gg-menu__links" aria-label="Main navigation">{pages.map(([label,to])=><Link tabIndex={open?0:-1} key={to} to={to} onClick={()=>setOpen(false)}>{label}<ArrowUpRight size={20}/></Link>)}</nav>
      <div className="gg-menu__aside"><span className="gg-kicker">EIGHT OPERATING COMPANIES</span><div>{companies.map(co=><Link key={co.slug} tabIndex={open?0:-1} to={`/businesses/${co.slug}`} onClick={()=>setOpen(false)}>{co.name}</Link>)}</div><Link tabIndex={open?0:-1} className="gg-menu__cta" to="/contact" onClick={()=>setOpen(false)}>Start a conversation <ArrowUpRight size={18}/></Link></div>
    </div>
  </>;
}
