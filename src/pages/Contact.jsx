import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/contact.css';

const Contact = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="contact-page">
      <Navbar />

      <section className="contact-hero">
        <div className="hero-container">
          <span className="hero-badge">Contact Us</span>
          <h1>Let's Connect</h1>
          <p>
            Have a question about our services? Want to discuss a partnership or investment opportunity?
            We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-container">
          <div className="contact-grid">
            {/* Left Side - Contact Info */}
            <div className="contact-info-section animate-on-scroll">
              <h2>Get in Touch</h2>

              <div className="contact-card">
                <h3>Corporate Office</h3>
                <div className="contact-detail">
                  <span className="label">Address</span>
                  <p>HVCH+482, Wannune 981107<br />Benue, Nigeria</p>
                </div>
                <div className="contact-detail">
                  <span className="label">Phone</span>
                  <a href="tel:+2347046952003">+234 704 695 2003</a>
                  <span className="note">Mon-Fri, 9AM - 6PM WAT</span>
                </div>
                <div className="contact-detail">
                  <span className="label">Email</span>
                  <a href="mailto:info@guegroup.com">info@guegroup.com</a>
                </div>
              </div>

              <div className="contact-card">
                <h3>Specific Inquiries</h3>
                <div className="contact-detail">
                  <span className="label">Partnerships</span>
                  <a href="mailto:partnerships@guegroup.com">partnerships@guegroup.com</a>
                </div>
                <div className="contact-detail">
                  <span className="label">Investment</span>
                  <a href="mailto:investment@guegroup.com">investment@guegroup.com</a>
                </div>
                <div className="contact-detail">
                  <span className="label">Investor Relations</span>
                  <a href="mailto:investorrelations@guegroup.com">investorrelations@guegroup.com</a>
                </div>
                <div className="contact-detail">
                  <span className="label">Careers</span>
                  <a href="mailto:careers@guegroup.com">careers@guegroup.com</a>
                </div>
                <div className="contact-detail">
                  <span className="label">Support</span>
                  <a href="mailto:support@guegroup.com">support@guegroup.com</a>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="contact-form-section animate-on-scroll">
              <h2>Send us a Message</h2>
              <form
                action="https://formspree.io/f/manyjvbb"
                method="POST"
                className="contact-form"
              >
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your.email@company.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    placeholder="Your company name"
                  />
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
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell us about your inquiry..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-button">
                  Send Message
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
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
