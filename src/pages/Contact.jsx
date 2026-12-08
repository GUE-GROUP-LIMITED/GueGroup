import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/rebuilt-pages.css';
import { Send } from 'lucide-react';

export default function Contact() {
 return <main className="gg-page rp-page"><Navbar/><header className="rp-hero gg-shell"><span className="gg-kicker">Contact</span><h1>Good things start<br/><em>with a conversation.</em></h1><div className="rp-hero-bottom"><p>Tell us what you have in mind. We’ll connect you with the right people across the group.</p><a className="gg-text-link" href="mailto:info@guegroup.com">info@guegroup.com <ArrowUpRight size={18}/></a></div></header>
 <section className="rp-contact gg-shell"><aside><span className="gg-section-label">Reach the group</span><h2>Let’s talk.</h2><p>Partnerships, investment enquiries, services, or something new — start here.</p><div className="rp-contact-detail"><span>Email</span><a href="mailto:info@guegroup.com">info@guegroup.com</a></div><div className="rp-contact-detail"><span>Call us</span><a href="tel:+2349041157068">+234 904 115 7068</a></div><div className="rp-contact-detail"><span>Visit us</span><p>Suite 19, Paper House & Office Suites<br/>No. 14 Balewa Crescent, High Level<br/>Makurdi, Benue State, Nigeria</p></div><div className="rp-contact-detail"><span>Office hours</span><p>Monday–Friday<br/>9am–5pm WAT</p></div><a href="mailto:careers@guegroup.com" className="gg-text-link">Career enquiries <ArrowUpRight size={18}/></a></aside><div className="rp-form-panel"><span className="gg-section-label">Your enquiry</span><h2>How can we help?</h2><form
                action="https://formspree.io/f/manyjvbb"
                method="POST"
                className="rp-form"
              >
                <div className="rp-form-row">
                  <div className="rp-field">
                    <label htmlFor="name">Full Name *</label>
                    <input type="text" id="name" name="name" placeholder="Your full name" required />
                  </div>
                  <div className="rp-field">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" name="email" placeholder="your.email@company.com" required />
                  </div>
                </div>

                <div className="rp-form-row">
                  <div className="rp-field">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" placeholder="Your phone number" />
                  </div>
                  <div className="rp-field">
                    <label htmlFor="company">Company</label>
                    <input type="text" id="company" name="company" placeholder="Your company name" />
                  </div>
                </div>

                <div className="rp-field">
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

                <div className="rp-field">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" rows="5" placeholder="Tell us about your inquiry..." required />
                </div>

                <button type="submit" className="gg-button gg-button--dark">
                  <span className="rp-submit">Send Message <Send size={16} /></span>
                </button>
              </form></div></section>
 <section className="rp-location"><div className="gg-shell"><span className="gg-section-label">Find us in Makurdi</span><h2>Our door is open.</h2></div><iframe src="https://www.google.com/maps?q=14+Balewa+Street,+High+Level,+Makurdi+970101,+Benue,+Nigeria&output=embed" title="Gue Group office location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></section><Footer/></main>;
}
