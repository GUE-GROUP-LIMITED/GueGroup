import React, { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../pages/Hero";
import About from "./About";
import "../css/contact.css";

const Home = () => {
  useEffect(() => {
    // Scroll animation observer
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

    // Observe all elements with $animate-on-scroll class
    const elements = document.querySelectorAll('.\\$animate-on-scroll');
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




      {/* core features & technologies have been distributed into the service cards above */}

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="contact-container">

          {/* Section Header */}
          <div className="contact-header $animate-on-scroll">
            <h2 className="contact-title">Get in Touch with GUE Group</h2>
            <p className="contact-subtitle">
              Ready to partner with our subsidiaries? Whether you need cybersecurity expertise,
              engineering solutions, or sustainable real estate development, we're here to connect
              you with the right team for exceptional results.
            </p>
          </div>

          <div className="contact-content">
            {/* Left Side - Contact Options */}
            <div className="contact-info $animate-on-scroll">

              {/* Primary Contact Card */}
              <div className="contact-card primary-contact">
                <div className="contact-card-header">
                  <div className="contact-icon">
                    <i className="bi bi-building"></i>
                  </div>
                  <h3>GUE Group Headquarters</h3>
                </div>
                <div className="contact-details">
                  <div className="contact-detail-item">
                    <div className="detail-icon">
                      <i className="bi bi-envelope-fill"></i>
                    </div>
                    <div className="detail-content">
                      <label>Email</label>
                      <a href="mailto:info@gueplc.com">info@gueplc.com</a>
                    </div>
                  </div>
                  <div className="contact-detail-item">
                    <div className="detail-icon">
                      <i className="bi bi-telephone-fill"></i>
                    </div>
                    <div className="detail-content">
                      <label>Phone</label>
                      <a href="tel:+2347046952003">+234 704 695 2003</a>
                      <p className="availability">Available Monday to Friday, 9 AM - 6 PM WAT</p>
                    </div>
                  </div>
                  <div className="contact-detail-item">
                    <div className="detail-icon">
                      <i className="bi bi-geo-alt-fill"></i>
                    </div>
                    <div className="detail-content">
                      <label>Office</label>
                      <p>HVCH+482, Wannune 981107, Benue, Nigeria<br/>6FVCHVCH+7J</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subsidiary Quick Links */}
              <div className="subsidiary-contacts">
                <h4>Direct Subsidiary Contact</h4>
                <div className="subsidiary-links">
                  <a href="https://guecyber.com/contact" target="_blank" rel="noopener noreferrer" className="subsidiary-link cyber">
                    <div className="subsidiary-icon">
                      <i className="bi bi-shield-check"></i>
                    </div>
                    <div className="subsidiary-info">
                      <span className="subsidiary-name">GUE Cyber</span>
                      <span className="subsidiary-type">Cybersecurity & Digital Transformation</span>
                    </div>
                    <i className="bi bi-arrow-right"></i>
                  </a>

                  <a href="https://eng.gueplc.com/contact" target="_blank" rel="noopener noreferrer" className="subsidiary-link engineering">
                    <div className="subsidiary-icon">
                      <i className="bi bi-gear-fill"></i>
                    </div>
                    <div className="subsidiary-info">
                      <span className="subsidiary-name">GUE Engineering</span>
                      <span className="subsidiary-type">Industrial Engineering & Automation</span>
                    </div>
                    <i className="bi bi-arrow-right"></i>
                  </a>

                  <a href="https://realty.gueplc.com/contact" target="_blank" rel="noopener noreferrer" className="subsidiary-link realty">
                    <div className="subsidiary-icon">
                      <i className="bi bi-building"></i>
                    </div>
                    <div className="subsidiary-info">
                      <span className="subsidiary-name">GUE Realty</span>
                      <span className="subsidiary-type">Sustainable Infrastructure & Development</span>
                    </div>
                    <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="contact-form-wrapper $animate-on-scroll">
              <div className="form-header">
                <h3>Send us a Message</h3>
                <p>Tell us about your project and we'll connect you with the right subsidiary</p>
              </div>

              <form
                action="https://formspree.io/f/manyjvbb"
                method="POST"
                className="modern-contact-form"
              >
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="firstName">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="Your first name"
                      required
                    />
                  </div>

                  <div className="form-field">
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
                  <div className="form-field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="your.email@company.com"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="company">Company</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      placeholder="Your company name"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="interest">Area of Interest</label>
                  <select id="interest" name="interest" className="form-select">
                    <option value="">Select an area...</option>
                    <option value="cybersecurity">Cybersecurity & Digital Transformation</option>
                    <option value="engineering">Engineering & Automation</option>
                    <option value="realty">Real Estate & Infrastructure</option>
                    <option value="general">General Inquiry</option>
                    <option value="partnership">Partnership Opportunities</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="message">Tell us about your project *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Describe your project, requirements, or how we can help you..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  <span>Send Message</span>
                  <i className="bi bi-send"></i>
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

export default Home;
