import React from 'react';
import { Phone, Mail, MapPin, Send, Clock, MessageSquare } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useRevealChildren } from '../hooks/useScrollReveal';
import '../css/contact.css';

const Contact = () => {
  const REVEAL_SEL = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
  const heroRef = useRevealChildren(REVEAL_SEL);
  const formRef = useRevealChildren(REVEAL_SEL);

  return (
    <main className="contact-page">
      <Navbar />

      {/* ─── Hero ─────────────────────────────────── */}
      <section className="page-hero contact-hero" ref={heroRef}>
        <div className="container contact-hero__inner">
          <div className="badge badge--light reveal">Gue Group Limited</div>
          <h1 className="reveal" style={{ transitionDelay: '80ms' }}>Contact the Group</h1>
          <p className="reveal" style={{ transitionDelay: '160ms' }}>
            Have a question about the group structure, a subsidiary, or a partnership opportunity?
            Reach out and we’ll connect you with the right team.
          </p>
        </div>
      </section>

      {/* ─── Content ──────────────────────────────── */}
      <section className="section contact-content" ref={formRef}>
        <div className="container">
          <div className="contact-lead reveal-group">
            <div className="contact-lead__copy reveal">
              <div className="badge">Group access point</div>
              <h2>Use this page to reach the right part of the business.</h2>
              <p>
                Whether the request is about partnerships, operations, careers, or general enquiries,
                this is the quickest route into the Group.
              </p>
            </div>
            <div className="contact-lead__cards">
              <article className="reveal">
                <strong>General enquiries</strong>
                <p>Questions about the Group, its structure, or its operating companies.</p>
              </article>
              <article className="reveal">
                <strong>Partnerships</strong>
                <p>Requests related to collaboration, projects, or strategic opportunities.</p>
              </article>
              <article className="reveal">
                <strong>Careers</strong>
                <p>Applications and talent-related questions for open or future roles.</p>
              </article>
            </div>
          </div>

          <div className="contact-grid">

            {/* Left: info + map */}
            <div className="contact-info reveal-left">
              <h2>Our Location</h2>

              <div className="contact-details">
                {[
                  { Icon: MapPin,  label: 'Address',  value: 'HVCH+482, Wannune 981107, Benue, Nigeria' },
                  { Icon: Phone,   label: 'Phone',    value: '0904 115 7068', href: 'tel:+2349041157068' },
                  { Icon: Mail,    label: 'Email',    value: 'info@guegroup.com', href: 'mailto:info@guegroup.com' },
                  { Icon: Clock,   label: 'Hours',    value: 'Mon – Fri, 9am – 5pm WAT' },
                ].map(({ Icon, label, value, href }) => (
                  <div className="contact-detail" key={label}>
                    <div className="contact-detail__icon"><Icon size={18} strokeWidth={1.5} /></div>
                    <div>
                      <span className="contact-detail__label">{label}</span>
                      {href ? <a href={href} className="contact-detail__value">{value}</a>
                             : <span className="contact-detail__value">{value}</span>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.4370000000002!2d8.8791214!3d7.5706547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105a0d00562206df%3A0xb7d16a7cb60abbf7!2sChief%20Magistrate%20Court!5e0!3m2!1sen!2sgb!4v1234567890"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gue Group Office Location"
                />
              </div>
            </div>

            {/* Right: form */}
            <div className="contact-form-wrap reveal-right">
              <div className="contact-form-header">
                <div className="contact-form-header__icon">
                  <MessageSquare size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <h2>Send Us a Message</h2>
                  <p>We typically respond within 24 hours.</p>
                </div>
              </div>

              <form
                action="https://formspree.io/f/manyjvbb"
                method="POST"
                className="contact-form"
              >
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input type="text" id="name" name="name" placeholder="Your full name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" name="email" placeholder="your.email@company.com" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" placeholder="Your phone number" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input type="text" id="company" name="company" placeholder="Your company name" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="inquiry_type">Inquiry Type *</label>
                  <select id="inquiry_type" name="inquiry_type" required>
                    <option value="">Select an option...</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="investment">Investment Inquiry</option>
                    <option value="technology">Technology Services</option>
                    <option value="engineering">Engineering Services</option>
                    <option value="infrastructure">Infrastructure Development</option>
                    <option value="careers">Career Opportunity</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" rows="5" placeholder="Tell us about your inquiry..." required />
                </div>

                <button type="submit" className="btn btn-primary contact-submit">
                  <span className="btn-arrow">Send Message <Send size={16} /></span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Contact;
