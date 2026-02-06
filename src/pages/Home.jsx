import React, { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../pages/Hero";
import About from "./About";
import "../css/contact.css";

const Home = () => {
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

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <header>
        <Navbar />
      </header>

      <Hero />
      <About />

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="contact-container">

          {/* Section Header */}
          <div className="contact-header animate-on-scroll">
            <span className="contact-badge">Get in Touch</span>
            <h2 className="contact-title">Let's start a <span className="highlight">conversation.</span></h2>
            <p className="contact-subtitle">
              Ready to partner with our subsidiaries? Whether you need cybersecurity expertise,
              engineering solutions, or sustainable real estate development, we're here to help.
            </p>
          </div>

          <div className="contact-grid">

            {/* Left Side - Contact Info */}
            <div className="contact-info-side animate-on-scroll">

              {/* Main Contact Card */}
              <div className="info-card main-card">
                <div className="card-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M3 21H21M5 21V7L13 3V21M13 21H19V11L13 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>GUE Group Headquarters</h3>

                <div className="contact-details-list">
                  <div className="detail-row">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div>
                      <span className="detail-label">Email</span>
                      <a href="mailto:info@gueplc.com">info@gueplc.com</a>
                    </div>
                  </div>

                  <div className="detail-row">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M22 16.92V19.92C22 20.48 21.56 20.96 21 21C14.39 21.25 8.32 18.03 4.15 13.85C-0.02 9.68 -1.25 3.61 3 1C3.04 0.44 3.52 0 4.08 0H7.08C7.56 0 7.98 0.34 8.07 0.82C8.16 1.37 8.31 1.91 8.51 2.43C8.68 2.87 8.58 3.37 8.24 3.71L6.91 5.04C9.47 9.26 12.74 12.53 16.96 15.09L18.29 13.76C18.63 13.42 19.13 13.32 19.57 13.49C20.09 13.69 20.63 13.84 21.18 13.93C21.66 14.02 22 14.44 22 14.92V16.92Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div>
                      <span className="detail-label">Phone</span>
                      <a href="tel:+2347046952003">+234 704 695 2003</a>
                      <span className="detail-note">Mon-Fri, 9AM - 6PM WAT</span>
                    </div>
                  </div>

                  <div className="detail-row">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" />
                      <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    <div>
                      <span className="detail-label">Office</span>
                      <span>HVCH+482, Wannune 981107</span>
                      <span>Benue, Nigeria</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subsidiary Links */}
              <div className="subsidiary-links-card">
                <h4>Direct Subsidiary Contact</h4>
                <div className="subsidiary-grid">
                  <a href="https://guecyber.com/contact" target="_blank" rel="noopener noreferrer" className="sub-link cyber">
                    <div className="sub-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="sub-info">
                      <span className="sub-name">GUE Cyber</span>
                      <span className="sub-type">Cybersecurity & Digital</span>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="arrow">
                      <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>

                  <a href="https://eng.gueplc.com/contact" target="_blank" rel="noopener noreferrer" className="sub-link engineering">
                    <div className="sub-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                        <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="sub-info">
                      <span className="sub-name">GUE Engineering</span>
                      <span className="sub-type">Industrial Solutions</span>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="arrow">
                      <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>

                  <a href="https://realty.gueplc.com/contact" target="_blank" rel="noopener noreferrer" className="sub-link realty">
                    <div className="sub-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M3 21H21M5 21V7L13 3V21M13 21H19V11L13 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="sub-info">
                      <span className="sub-name">GUE Realty</span>
                      <span className="sub-type">Real Estate & Development</span>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="arrow">
                      <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="contact-form-side animate-on-scroll">
              <div className="form-card">
                <div className="form-header">
                  <h3>Send us a message</h3>
                  <p>We'll connect you with the right team</p>
                </div>

                <form
                  action="https://formspree.io/f/manyjvbb"
                  method="POST"
                  className="contact-form"
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name *</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        placeholder="Your first name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name *</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        placeholder="Your last name"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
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
                      <label htmlFor="company">Company</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        placeholder="Your company name"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="interest">Area of Interest</label>
                    <select id="interest" name="interest">
                      <option value="">Select an area...</option>
                      <option value="cybersecurity">Cybersecurity & Digital Transformation</option>
                      <option value="engineering">Engineering & Automation</option>
                      <option value="realty">Real Estate & Infrastructure</option>
                      <option value="general">General Inquiry</option>
                      <option value="partnership">Partnership Opportunities</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Your Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Tell us about your project or how we can help..."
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
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Home;
