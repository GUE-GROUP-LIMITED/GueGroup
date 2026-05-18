import React from 'react';
import {
  Briefcase, GraduationCap, Cpu, Wrench,
  Lightbulb, TrendingUp, Globe, Users, ArrowRight, Mail, Check
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroCollage from '../components/home/HeroCollage';
import { useRevealChildren } from '../hooks/useScrollReveal';
import '../css/careers.css';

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

const programs = [
  {
    Icon: Briefcase,
    title: 'Career Opportunities',
    description: 'Full-time and contract positions across technology, mobility, engineering, infrastructure, education, and smart agriculture.',
    items: ['Software Engineers and Developers', 'Systems Engineers and Architects', 'Operations and Project Managers', 'Automotive Engineers', 'Infrastructure and Real Estate Professionals']
  },
  {
    Icon: GraduationCap,
    title: 'Internship Programs',
    description: 'Hands-on experience for emerging talent across our core sectors.',
    items: ['Engineering internships', 'Technology internships', 'Administration and operations internships']
  },
  {
    Icon: Wrench,
    title: 'Engineering Training',
    description: 'Professional development and technical training programs.',
    items: ['Industrial engineering certification', 'Technical skills development', 'Leadership and management training']
  },
  {
    Icon: Cpu,
    title: 'Technology Fellowships',
    description: 'Advanced development programs for technology professionals.',
    items: ['AI and machine learning specialization', 'Cloud architecture programs', 'Cybersecurity fellowships']
  },
];

const benefits = [
  { Icon: Lightbulb, title: 'Innovation',    desc: 'Work on cutting-edge technology and engineering solutions.' },
  { Icon: TrendingUp, title: 'Growth',       desc: 'Develop your career through continuous learning and advancement.' },
  { Icon: Globe,     title: 'Impact',        desc: 'Contribute to Africa\'s industrial transformation and economic growth.' },
  { Icon: Users,     title: 'Collaboration', desc: 'Work with talented teams across multiple sectors and disciplines.' },
];

const Careers = () => {
  const heroRef     = useRevealChildren();
  const programsRef = useRevealChildren();
  const benefitsRef = useRevealChildren();

  return (
    <main className="careers-page">
      <Navbar />

      {/* ─── Hero ─────────────────────────────────── */}
      <section className="page-hero careers-hero" ref={heroRef}>
        <div className="container careers-hero__inner">
          <div className="careers-hero__copy">
            <div className="badge badge--light reveal">Careers</div>
            <h1 className="reveal" style={{ transitionDelay: '80ms' }}>Join Our Team</h1>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              Gue Group Limited is building Africa's future through technology, mobility, engineering,
              infrastructure, education, and smart agriculture. Join us to work on meaningful projects
              that transform industries.
            </p>
            <a href="mailto:careers@guegroup.com" className="btn btn-accent reveal" style={{ transitionDelay: '240ms' }} onClick={addRipple}>
              <span className="btn-arrow">Apply Now <Mail size={16} /></span>
            </a>
          </div>
          <div className="careers-hero__visual reveal-right">
            <HeroCollage 
              images={['/img/img (4).jpg', '/img/img (5).jpg', '/img/staff.png']} 
              badgeText="CAREERS AT GUE GROUP • " 
              badgeCenter="HIRE" 
            />
          </div>
        </div>
      </section>

      {/* ─── Programs ─────────────────────────────── */}
      <section className="section" ref={programsRef}>
        <div className="container">
          <div className="section-head center">
            <div className="badge reveal">Opportunities</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Opportunities at Gue Group Limited</h2>
            <p className="reveal" style={{ transitionDelay: '160ms' }}>
              We're seeking talented professionals across our multi-sector subsidiaries to join
              our growing team and contribute to Africa's industrial development.
            </p>
          </div>

          <div className="careers-grid reveal-group">
            {programs.map(({ Icon, title, description, items }) => (
              <div className="careers-card reveal" key={title}>
                <div className="careers-card__icon">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="careers-card__items">
                  {items.map((item) => (
                    <li key={item}>
                      <Check size={14} color="var(--c-accent)" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Benefits ─────────────────────────────── */}
      <section className="section section-dark" ref={benefitsRef}>
        <div className="container">
          <div className="section-head center">
            <div className="badge badge--light reveal">Why Join Us</div>
            <h2 className="reveal" style={{ transitionDelay: '80ms' }}>Why Join Gue Group Limited</h2>
          </div>

          <div className="benefits-grid reveal-group">
            {benefits.map(({ Icon, title, desc }) => (
              <div className="benefit-card reveal" key={title}>
                <div className="benefit-card__icon">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="careers-apply reveal">
            <h3>Ready to Apply?</h3>
            <p>Send your CV and cover letter to our careers team.</p>
            <a href="mailto:careers@guegroup.com" className="btn btn-accent" onClick={addRipple}>
              <span className="btn-arrow">Submit Your Application <ArrowRight size={16} /></span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Careers;
