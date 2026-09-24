import { Link } from 'react-router-dom';
import {
  ArrowRight, ShieldCheck,
  Building2, Target, BarChart3, ChevronRight
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroCollage from '../components/home/HeroCollage';
import { useRevealChildren } from '../hooks/useScrollReveal';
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
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const GlobeIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
  </svg>
);

const XIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
  </svg>
);

const teamMembers = [
  {
    name: 'Gabriel Aloho',
    role: 'Group Chairman',
    image: 'https://www.gabrielaloho.com/gabriel-big.png',
    bio: 'Over 16 years of entrepreneurship beginning with Gabbito ICT World in Makurdi in 2010. MSc Information Security & Digital Forensics, University of East London (2025). IT consultant and software developer.',
    linkedin: 'https://www.linkedin.com/in/gabriel-aloho/',
    website: 'https://www.gabrielaloho.com',
    gueCyber: 'https://www.guecyber.com',
    level: 'Governance'
  },
  {
    name: 'Oglaya Jensen',
    role: 'Partner & Non-Executive Director',
    image: '/Team/team/Oglaya-Jensen1.jpeg',
    bio: 'Partner of Gue Group Limited with deep experience in hospitality and textile industries. Born and raised in Amsterdam, the Netherlands, Oglaya brings a global perspective.',
    linkedin: 'https://www.linkedin.com/in/oglaya-jensen-9a8657237/',
    level: 'Governance'
  },
  {
    name: 'Philip Dzer',
    role: 'Group Managing Director (GMD)',
    image: '/Team/Philip-Dzer.png',
    bio: 'Veteran engineer with over 35 years of experience spanning the Benue Ministry of Works, non-profit organizations, and multiple sectors.',
    linkedin: 'https://www.linkedin.com/in/philip-dzer-b2671a40a/',
    level: 'Executive'
  },
  {
    name: 'Ajon Hembafan',
    role: 'Group CIO',
    image: '/Team/team/Ajon-Hembafan.jpeg',
    bio: "Manages the group's information and communication technology infrastructure, systems, and digital transformation initiatives.",
    level: 'Executive'
  },
  {
    name: 'Peter Aloho',
    role: 'Company Secretary',
    image: '/Team/team/Peter-Aloho.jpeg',
    bio: 'Administration and management graduate with extensive experience supporting startups and operating organizations since 2014.',
    linkedin: 'https://www.linkedin.com/in/aloho-peter-2b2116180',
    level: 'Governance'
  },

  {
    name: 'Samuel Aloho',
    role: 'Managing Director / Head of Realty',
    image: '/img/blank-profile-picture-973460_960_720.webp',
    bio: 'Real Estate and Consultancy — Gue Realty Limited',
    level: 'Operational'
  },
  {
    name: 'Enoch Aondo',
    role: 'Head Gue Cyber',
    image: '/Team/team/Enoch-Aondo.jpeg',
    bio: 'Head of Gue Cyber and its Services',
    level: 'Executive'
  },
  {
    name: 'Nenge Philip',
    role: 'General Operations Manager',
    image: '/Team/team/Nenge-Phillip.jpeg',
    bio: 'Industrial Infrastructure and Manufacturing Clusters — Gue Industrial Parks Ltd',
    level: 'Operational'
  },
  {
    name: 'Destiny Magashi',
    role: 'Managing Director / Head of Education',
    image: '/Team/team/Destiny-Magashi.jpeg',
    bio: 'Education and Workforce Development — Gue Educational Limited',
    level: 'Operational'
  },
  {
    name: 'John Tyokase',
    role: 'Managing Director / Head of Smart Agriculture',
    image: '/Team/team/John-Tyokase.jpeg',
    bio: 'Smart Agriculture and Agro-Industrial Platforms — Gue Smart Farming Ltd',
    level: 'Operational'
  },
  {
    name: 'Umoke Uchenna',
    role: 'Head of Software Engineering',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/uche%20potrait.jpg-bx840Ymck544BqChHf4CgKD7qiau6W.jpeg',
    bio: 'Oversees the development and implementation of software solutions across the Gue Group.',
    linkedin: 'https://www.linkedin.com/in/uchenna-umoke/',
    website: 'https://kerpaskey.vercel.app/',
    github: 'https://github.com/mrauthentik',
    x: 'https://x.com/umokeuchenna',
    level: 'Operational'
  }
];

const TeamCard = ({ member }) => (
  <div className="team-card reveal">
    <div className="team-card__img">
      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        onError={(e) => { e.currentTarget.src = '/img/blank-profile-picture-973460_960_720.webp'; }}
      />
    </div>
    <div className="team-card__body">
      <h4>{member.name}</h4>
      <span className="team-card__role">{member.role}</span>
      <p>{member.bio}</p>
      {(member.linkedin || member.github || member.website || member.gueCyber || member.x) && (
        <div className="team-card__socials">
          {member.linkedin && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-card__li" aria-label="LinkedIn">
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>
          )}
          {member.github && (
            <a href={member.github} target="_blank" rel="noopener noreferrer" className="team-card__li team-card__li--github" aria-label="GitHub">
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
          )}
          {member.website && (
            <a href={member.website} target="_blank" rel="noopener noreferrer" className="team-card__li team-card__li--web" aria-label="Website">
              <GlobeIcon size={16} />
              <span>Website</span>
            </a>
          )}
          {member.gueCyber && (
            <a href={member.gueCyber} target="_blank" rel="noopener noreferrer" className="team-card__li team-card__li--web" aria-label="Gue Cyber">
              <GlobeIcon size={16} />
              <span>Gue Cyber</span>
            </a>
          )}
          {member.x && (
            <a href={member.x} target="_blank" rel="noopener noreferrer" className="team-card__li team-card__li--x" aria-label="X (Twitter)">
              <XIcon size={16} />
              <span> (Twitter)</span>
            </a>
          )}
        </div>
      )}
    </div>
  </div>
);

const About = () => {
  const heroRef = useRevealChildren();
  const originRef = useRevealChildren();
  const modelRef = useRevealChildren();
  const teamRef = useRevealChildren();

  return (
    <main className="about-page">
      <Navbar />

      {/* ═══ PAGE HERO ═══════════════════════════════ */}
      <section className="page-hero about-page-hero" ref={heroRef}>
        <div className="container about-page-hero__inner">
          <div className="about-page-hero__copy">
            <div className="badge badge--light reveal">Holding Company</div>
            <h1 className="reveal" style={{ transitionDelay: '80ms' }}>
              Gue Group Limited — <span className="about-hero-accent">The Holding Company Behind</span> 8 Operating Businesses
            </h1>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              We provide governance, strategic direction, and capital discipline across
              a portfolio of subsidiaries operating in technology, engineering, real estate,
              mobility, agriculture, manufacturing, and education.
            </p>
            <p className="reveal" style={{ transitionDelay: '240ms' }}>
              Each operating company runs independently, while the Group sets portfolio
              priorities, oversees risk, and drives long-term value creation.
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

          <div className="about-page-hero__visual reveal-right">
            <HeroCollage
              images={['/img/officetables.jpeg', '/img/staffoncomputer.jpeg', '/img/managerandstaff.jpeg']}
              badgeText="OUR HOLDING COMPANY • GUE GROUP • "
              badgeCenter="EST"
            />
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

          <div className="section-head center section-head--tight">
            <div className="badge reveal">Corporate Timeline</div>
            <h3 className="reveal" style={{ transitionDelay: '80ms' }}>The full journey from origin to group scale</h3>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              A 16-year progression from a single IT business in Benue State to an incorporated
              holding company with nine active subsidiaries across Nigeria and Belgium.
            </p>
          </div>

          <div className="history-grid reveal-group">
            {[
              {
                year: '2010',
                title: 'Gabbito ICT World',
                role: 'BN MK3593 · MAKURDI, BENUE STATE',
                desc: 'Founded March 2010 as a cyber cafe, IT support, printing, and ICT services business in Makurdi. The entrepreneurial origin of the group.',
                color: '#FF5A5F',
              },
              {
                year: '2020',
                title: 'Code-Snippet Enterprise',
                role: 'BN 3167539 · ABUJA, NIGERIA',
                desc: 'Registered August 2020 for software development and digital solutions. Later transitioned into GUE Engineering Limited.',
                color: '#52D8FF',
              },
              {
                year: '2024',
                title: 'Gue Group Limited Incorporated',
                role: 'RC 7501599 · MAY 2024',
                desc: 'Holding company incorporated under CAMA 2020 to formalize the growing portfolio of operating companies.',
                color: '#58D68D',
              },
              {
                year: '2025',
                title: 'Three Subsidiaries Incorporated',
                role: 'MARCH 2025',
                desc: 'Gue Cyber Limited, GUE Engineering Limited, and GUE Realty Ltd were incorporated as private limited companies.',
                color: '#52D8FF',
              },
              {
                year: '2026',
                title: 'Five More Subsidiaries',
                role: 'MARCH-APRIL 2026',
                desc: 'Educational, Mobility, Smart Farming, Industrial Parks, and Gue Cyber Belgium were incorporated or registered.',
                color: '#FFBF5A',
              },
              {
                year: 'Now',
                title: 'Nine Active Subsidiaries',
                role: '2026 · ACTIVE',
                desc: 'The group now operates nine subsidiaries across technology, financial inclusion, real estate, agriculture, manufacturing, education, and mobility in Nigeria and Belgium.',
                color: '#67E78D',
              },
            ].map((item) => (
              <article className="history-item reveal" key={`${item.year}-${item.title}`}>
                <div className="history-item__year">{item.year}</div>
                <div className="history-item__body">
                  <div className="history-item__dot" style={{ background: item.color }} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <div className="history-item__role" style={{ color: item.color }}>{item.role}</div>
                  <p>{item.desc}</p>
                </div>
              </article>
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
              { Icon: Target, num: '03', title: 'Long-Term Scale', desc: 'The model is designed to absorb new opportunities, strengthen operating businesses, and build durable value over time.' },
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
            <div className="badge reveal">Group Leadership</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>The People Behind the Group</h2>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              Group leadership is maintained at board and executive level for consistency across subsidiaries.
            </p>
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

      <Footer />
    </main>
  );
};

export default About;