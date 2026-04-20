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
          <span className="hero-badge">Gue Group Limited</span>
          <h1>Contact the Holding Company</h1>
          <p>
            Have a question about the group structure, a subsidiary, or a partnership opportunity?
            Reach out and we will connect you with the right team.
          </p>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-container">
          <div className="contact-grid">
            {/* Left Side - Map */}
            <div className="contact-info-section animate-on-scroll">
              <h2>Our Location</h2>
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.4370000000002!2d8.8791214!3d7.5706547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105a0d00562206df%3A0xb7d16a7cb60abbf7!2sChief%20Magistrate%20Court!5e0!3m2!1sen!2sgb!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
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
