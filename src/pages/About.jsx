import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/rebuilt-pages.css';
const teamMembers = [
  {
    name: 'Gabriel Aloho',
    role: 'Group Chairman',
    image: 'https://www.gabrielaloho.com/gabriel-big.png',
    bio: 'Over 16 years of entrepreneurship beginning with Gabbito ICT World in Makurdi in 2010. MSc in Information Security & Digital Forensics (2025). IT consultant and software developer.',
    linkedin: 'https://www.linkedin.com/in/gabriel-aloho/',
    website: 'https://www.gabrielaloho.com',
    gueCyber: 'https://cyber.guegroup.com',
    level: 'Governance'
  },
  {
    name: 'Oglaya Jensen',
    role: 'Partner & Non-Executive Director',
    image: '/Team/team/Oglaya-Jensen1.jpeg',
    bio: 'Partner of Gue Group Limited with deep experience in hospitality and textile industries.',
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

const history = [{year: '2010',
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
                title: 'Gabbito ICT World Becomes Gue Cyber',
                role: 'MARCH 2025',
                desc: 'After Gue Group was established, Gabbito ICT World was converted into Gue Cyber Limited and joined the Group as a subsidiary. GUE Engineering Limited and GUE Realty Ltd were also incorporated.',
                color: '#52D8FF',
              },
              {
                year: '2026',
                title: 'Five More Subsidiaries',
                role: 'MARCH-APRIL 2026',
                desc: 'GUE Educational Limited, GUE Mobility Limited, GUE Smart Farming Ltd, GUE Industrial Parks Ltd, and GUEMONI Limited were incorporated.',
                color: '#FFBF5A',
              },
              {
                year: 'Now',
                title: 'Eight Active Subsidiaries',
                role: '2026 · ACTIVE',
                desc: 'The group now operates eight subsidiaries across technology, financial inclusion, real estate, agriculture, manufacturing, education, and mobility in Nigeria.',
                color: '#67E78D',
              }];
export default function About() {
 return <main className="gg-page rp-page"><Navbar/>
 <header className="rp-hero gg-shell"><span className="gg-kicker">About the group</span><h1>Many strengths.<br/><em>One shared direction.</em></h1><div className="rp-hero-bottom"><p>A Nigerian holding company connecting specialist businesses with the strategy, governance, and support to build lasting value.</p><a className="gg-text-link" href="#leadership">Meet our leadership <ArrowUpRight size={18}/></a></div></header>
 <div className="rp-panorama"><img src="/img/hero.png" alt="Gue Group real estate property"/><span>Rooted in Nigeria. Building for the long term.</span></div>
 <section className="rp-spread gg-shell"><span className="gg-section-label">Our purpose</span><div><h2>Specialist expertise.<br/><em>Collective ambition.</em></h2><p>Gue Group Limited provides strategic direction and oversight to eight operating companies across technology, engineering, real estate, agriculture, manufacturing, education, mobility, and financial inclusion.</p><div className="rp-columns">{[['Governance','The group sets direction, oversees capital allocation, and maintains a shared standard for discipline across the portfolio.'],['Portfolio building','Each subsidiary keeps its specialist focus while benefiting from group ownership, shared strategy, and common oversight.'],['Long-term scale','The model is designed to absorb new opportunities, strengthen operating businesses, and build durable value over time.']].map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><Link to="/businesses" className="gg-text-link">Explore our businesses <ArrowUpRight size={18}/></Link></div></section>
 <section className="rp-tinted" id="mission"><div className="gg-shell rp-spread"><span className="gg-section-label">Our story</span><div><h2>Built over time.<br/><em>Looking ahead.</em></h2><div className="rp-timeline">{history.map(item=><article key={item.year}><strong>{item.year}</strong><div><h3>{item.title}</h3><span className="rp-caption">{item.role}</span><p>{item.desc}</p></div></article>)}</div></div></div></section>
 <section id="leadership" className="gg-shell rp-section"><div className="rp-section-head"><span className="gg-section-label">Leadership</span><h2>The people moving<br/><em>the group forward.</em></h2></div>{['Governance','Executive','Operational'].map(level=><div className="rp-team-level" key={level}><h3>{level === 'Governance' ? 'Group board' : level === 'Executive' ? 'Group leadership' : 'Subsidiary leadership'}</h3><div className="rp-team">{teamMembers.filter(m=>m.level===level).map(m=><article key={m.name}><img src={m.image} alt={m.name} loading="lazy"/><span className="rp-caption">{m.role}</span><h4>{m.name}</h4><p>{m.bio}</p><div className="rp-socials">{[['LinkedIn',m.linkedin],['Website',m.website],['GitHub',m.github],['X',m.x],['Gue Cyber',m.gueCyber]].filter(([,url])=>url).map(([name,url])=><a key={name} href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>)}</div></article>)}</div></div>)}</section><Footer/></main>;
}
