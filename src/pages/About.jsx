import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Leaf, Users, ShieldCheck,
  Building2, Target, BarChart3, ChevronRight
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useRevealChildren } from '../hooks/useScrollReveal';
import useParallax from '../hooks/useParallax';
import '../css/about.css';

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

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const teamMembers = [
  {
    name: 'Gabriel Aloho',
    role: 'Group Chairman',
    image: 'https://www.gabrielaloho.com/gabriel-big.png',
    bio: 'Fullstack Developer and technology leader based in Belgium. MSc Information Security & Digital Forensics. Experienced in building mobile, web, desktop, and cross-platform software products.',
    linkedin: 'https://www.linkedin.com/in/gabriel-aloho/',
    level: 'Governance'
  },
  {
    name: 'Oglaya Jensen',
    role: 'Founding Partner & Non-Executive Director',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Founding partner of Gue Group Limited with deep experience in hospitality and textile industries. Born and raised in Amsterdam, the Netherlands, Oglaya brings a global perspective.',
    linkedin: 'https://www.linkedin.com/in/oglaya-jensen-1a8578151/',
    level: 'Governance'
  },
  {
    name: 'Peter Aloho',
    role: 'Group Company Secretary',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Administration and management graduate with extensive experience supporting startups and operating organizations since 2014.',
    level: 'Governance'
  },
  {
    name: 'Philip Dzer',
    role: 'Group Managing Director (GMD)',
    image: '/Team/Philip-Dzer.png',
    bio: 'Veteran engineer with over 35 years of experience spanning the Benue Ministry of Works, non-profit organizations, and multiple sectors.',
    level: 'Executive'
  },
  {
    name: 'To be appointed',
    role: 'Group CFO',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Manages consolidated accounting, group tax strategy, and financial reporting.',
    level: 'Executive'
  },
  {
    name: 'To be appointed',
    role: 'Managing Director / Head of Mobility',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Mobility Solutions and Transport — Gue Mobility Limited',
    level: 'Operational'
  },
  {
    name: 'To be appointed',
    role: 'Managing Director / Head of Engineering',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Technical Support and Infrastructure — Gue Engineering Limited',
    level: 'Operational'
  },
  {
    name: 'To be appointed',
    role: 'Managing Director / Head of Realty',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Real Estate and Consultancy — Gue Realty Limited',
    level: 'Operational'
  },
  {
    name: 'To be appointed',
    role: 'General Manager',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Industrial Infrastructure and Manufacturing Clusters — Gue Industrial Parks Ltd',
    level: 'Operational'
  },
  {
    name: 'To be appointed',
    role: 'Managing Director / Head of Education',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Education and Workforce Development — Gue Educational Limited',
    level: 'Operational'
  },
  {
    name: 'To be appointed',
    role: 'Managing Director / Head of Smart Agriculture',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Smart Agriculture and Agro-Industrial Platforms — Gue Smart Farming Ltd',
    level: 'Operational'
  }
];

const TeamCard = ({ member }) => (
  <div className="team-card reveal">
    <div className="team-card__img">
      <img src={member.image} alt={member.name} loading="lazy" />
    </div>
    <div className="team-card__body">
      <h4>{member.name}</h4>
      <span className="team-card__role">{member.role}</span>
      <p>{member.bio}</p>
      {member.linkedin && (
        <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-card__li" aria-label="LinkedIn">
          <LinkedinIcon size={16} />
          <span>LinkedIn</span>
        </a>
      )}
    </div>
  </div>
);

const About = () => {
  const heroRef      = useRevealChildren('.reveal');
  const originRef    = useRevealChildren('.reveal');
  const modelRef     = useRevealChildren('.reveal');
  const teamRef      = useRevealChildren('.reveal');
  const esgRef       = useRevealChildren('.reveal');
  const parallaxImg  = useParallax(0.2);

  return (
    <main className="about-page">
      <Navbar />

      {/* ═══ PAGE HERO ═══════════════════════════════ */}
      <section className="page-hero about-page-hero" ref={heroRef}>
        <div className="container about-page-hero__inner">
          <div className="about-page-hero__copy">
            <div className="badge badge--light reveal">Holding Company</div>
            <h1 className="reveal" style={{ transitionDelay: '80ms' }}>
              Gue Group Limited —<br />
              <span className="about-hero-accent">Building an Integrated</span><br />
              Multi-Sector Holding Company
            </h1>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              A multi-sector holding company that owns and manages specialized subsidiaries
              across technology, engineering, mobility, real estate, manufacturing,
              education, and smart agriculture.
            </p>
            <p className="reveal" style={{ transitionDelay: '240ms' }}>
              Our holding company model allows each subsidiary to operate with operational
              independence while benefiting from centralized governance, strategic direction,
              and financial stewardship.
            </p>

            {/* Timeline checkmarks */}
            <div className="about-timeline reveal" style={{ transitionDelay: '320ms' }}>
              {[
                '2010: Gue Cyber began as an IT support enterprise',
                '2020: Code-Snippet Enterprise launched, later became Gue Engineering Limited',
                '2024: Gue Group Limited was incorporated as the holding company',
              ].map((item) => (
                <div className="about-timeline__item" key={item}>
                  <div className="about-timeline__check"><ShieldCheck size={16} /></div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="about-page-hero__actions reveal" style={{ transitionDelay: '400ms' }}>
              <Link to="/sectors" className="btn btn-accent" onClick={addRipple}>
                <span className="btn-arrow">Explore Sectors <ArrowRight size={16} /></span>
              </Link>
              <Link to="/investor-relations" className="btn btn-outline-light">
                View Group Structure
              </Link>
            </div>
          </div>

          <div className="about-page-hero__visual reveal-right" ref={parallaxImg}>
            <div className="about-hero-collage">
              <img src="/img/hero.png" alt="Gue Group headquarters" loading="eager" className="about-hero-img1" />
              <img src="/img/staff.png" alt="Gue Group team" loading="lazy" className="about-hero-img2" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ORIGIN STORY ════════════════════════════ */}
      <section className="section" id="mission" ref={originRef}>
        <div className="container">
          <div className="section-head center">
            <div className="badge reveal">How We Came Together</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>From specialist enterprises to a holding company</h2>
          </div>

          <div className="origin-grid reveal-group">
            {[
              { num: '01', year: '2010', name: 'Gue Cyber Limited', desc: 'Started life as an IT support enterprise, then pivoted into cybersecurity in 2025 and moved into LLC status as the business matured.' },
              { num: '02', year: '2020', name: 'Gue Engineering Limited', desc: 'Began as Code-Snippet Enterprise, a software engineering venture, then evolved into a broader engineering platform and became an LLC in 2025.' },
              { num: '03', year: '2024', name: 'Gue Group Limited', desc: 'Incorporated as the holding company to coordinate governance, capital, and majority ownership across the portfolio as new platforms were added.' },
            ].map(({ num, year, name, desc }) => (
              <div className="origin-card reveal" key={num}>
                <div className="origin-card__num">{num}</div>
                <div className="origin-card__year">{year}</div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHAT THE HOLDING COMPANY DOES ═══════════ */}
      <section className="section section-light" id="mission-2" ref={modelRef}>
        <div className="container">
          <div className="section-head center">
            <div className="badge reveal">What The Holding Company Does</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>A structure built to support specialist subsidiaries</h2>
          </div>

          <div className="model-pillars reveal-group">
            {[
              { Icon: Building2, num: '01', title: 'Governance', desc: 'The group sets direction, oversees capital allocation, and maintains a shared standard for discipline across the portfolio.' },
              { Icon: BarChart3, num: '02', title: 'Portfolio Building', desc: 'Each subsidiary keeps its specialist focus while benefiting from group ownership, shared strategy, and common oversight.' },
              { Icon: Target,    num: '03', title: 'Long-Term Scale', desc: 'The model is designed to absorb new opportunities, strengthen operating businesses, and build durable value over time.' },
            ].map(({ Icon, num, title, desc }) => (
              <div className="model-pillar reveal" key={num}>
                <div className="model-pillar__icon">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <div className="model-pillar__num">{num}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ LEADERSHIP ═══════════════════════════════ */}
      <section className="section" id="leadership" ref={teamRef}>
        <div className="container">
          <div className="section-head center">
            <div className="badge reveal">Management &amp; Governance</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Group Board, Executives &amp; Subsidiary Leads</h2>
          </div>

          {/* Governance */}
          <div className="team-level">
            <div className="team-level__label">
              <ChevronRight size={16} />
              <span>Governance Level — Group Board</span>
            </div>
            <div className="team-grid reveal-group">
              {teamMembers.filter((m) => m.level === 'Governance').map((m) => (
                <TeamCard key={m.name} member={m} />
              ))}
            </div>
          </div>

          {/* Executive */}
          <div className="team-level">
            <div className="team-level__label">
              <ChevronRight size={16} />
              <span>Executive Level — Group HQ</span>
            </div>
            <div className="team-grid reveal-group">
              {teamMembers.filter((m) => m.level === 'Executive').map((m) => (
                <TeamCard key={m.name + m.role} member={m} />
              ))}
            </div>
          </div>

          {/* Operational */}
          <div className="team-level">
            <div className="team-level__label">
              <ChevronRight size={16} />
              <span>Operational Level — Subsidiaries</span>
            </div>
            <div className="team-grid reveal-group">
              {teamMembers.filter((m) => m.level === 'Operational').map((m) => (
                <TeamCard key={m.role} member={m} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ESG / SUSTAINABILITY ════════════════════ */}
      <section className="section section-dark" ref={esgRef}>
        <div className="container">
          <div className="about-esg">
            <div className="about-esg__copy">
              <div className="badge badge--light reveal">Sustainability</div>
              <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Our commitment to responsible growth</h2>
              <p className="reveal" style={{ transitionDelay: '160ms' }}>
                Environmental, Social, and Governance principles are embedded in everything we do.
                From sustainable development projects to secure digital transformation initiatives.
              </p>
              <Link to="/sustainability" className="btn btn-accent reveal" style={{ transitionDelay: '240ms' }} onClick={addRipple}>
                <span className="btn-arrow">Sustainability Report <ArrowRight size={16} /></span>
              </Link>
            </div>

            <div className="about-esg__cards reveal-group">
              {[
                { Icon: Leaf,       label: 'Environmental', desc: 'Green technology and sustainable practices embedded across all subsidiaries.' },
                { Icon: Users,      label: 'Social',        desc: 'Community development and workforce training across our regions.' },
                { Icon: ShieldCheck,label: 'Governance',    desc: 'Transparent, ethical practices with clear reporting standards.' },
              ].map(({ Icon, label, desc }) => (
                <div className="esg-card reveal" key={label}>
                  <div className="esg-card__icon"><Icon size={22} strokeWidth={1.5} /></div>
                  <h4>{label}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;