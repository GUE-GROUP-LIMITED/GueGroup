import React, { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../pages/Hero";
import About from "./About";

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
          {/* Left Side - Contact Info */}
          <div className="contact-info $animate-on-scroll">
            <h1 className="contact-title">Get in touch with us</h1>
            <p className="contact-description">
              We're here to help! Whether you have a question about our services, need assistance with your account, or want to provide feedback, our team is ready to assist you.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <label>Email:</label>
                <a href="mailto:info@guegroup.com">info@guegroup.com</a>
              </div>

              <div className="contact-detail-item">
                <label>Phone:</label>
                <a href="tel:+2348123456789">+234 812 345 6789</a>
                <p className="availability">Available Monday to Friday, 9 AM - 6 PM GMT</p>
              </div>
            </div>

            {/* <button className="live-chat-btn">
              <span>Live Chat</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 16 16 12 12 8"/>
                <line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
            </button> */}
          </div>

          {/* Right Side - Contact Form */}
          <div className="contact-form-wrapper $animate-on-scroll">
            <form
              action="https://formspree.io/f/manyjvbb"
              method="POST"
              className="modern-contact-form"
            >
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="Enter your first name..."
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Enter your last name..."
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address..."
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="message">How can we help you?</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Enter your message..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                <span>Send Message</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 16 16 12 12 8"/>
                  <line x1="8" y1="12" x2="16" y2="12"/>
                </svg>
              </button>
            </form>
          </div>
        </div>

        <style jsx>{`
          .contact-section {
            background: #f5f5f5;
            padding: 100px 20px;
          }

          .contact-container {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1.2fr;
            gap: 80px;
            align-items: start;
          }

          .contact-info {
            padding-right: 40px;
          }

          .contact-title {
            font-size: 3rem;
            font-weight: 700;
            color: #0a0a0a;
            margin-bottom: 24px;
            line-height: 1.2;
          }

          .contact-description {
            font-size: 1rem;
            color: #555;
            line-height: 1.8;
            margin-bottom: 40px;
          }

          .contact-details {
            margin-bottom: 40px;
          }

          .contact-detail-item {
            margin-bottom: 24px;
          }

          .contact-detail-item label {
            display: block;
            font-size: 0.9rem;
            font-weight: 600;
            color: #0a0a0a;
            margin-bottom: 8px;
          }

          .contact-detail-item a {
            font-size: 1.1rem;
            font-weight: 600;
            color: #0a0a0a;
            text-decoration: none;
            display: block;
          }

          .contact-detail-item a:hover {
            color: #2563eb;
          }

          .availability {
            font-size: 0.85rem;
            color: #888;
            margin-top: 4px;
          }

          .live-chat-btn {
            background: #0a0a0a;
            color: white;
            border: none;
            padding: 14px 28px;
            border-radius: 50px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 12px;
            transition: all 0.3s ease;
          }

          .live-chat-btn:hover {
            background: #2a2a2a;
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
          }

          .live-chat-btn svg {
            transition: transform 0.3s ease;
          }

          .live-chat-btn:hover svg {
            transform: translateX(4px);
          }

          .contact-form-wrapper {
            background: white;
            border-radius: 20px;
            padding: 48px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          }

          .modern-contact-form {
            display: flex;
            flex-direction: column;
            gap: 24px;
          }

          .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }

          .form-field {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .form-field label {
            font-size: 0.9rem;
            font-weight: 600;
            color: #0a0a0a;
          }

          .form-field input,
          .form-field textarea {
            padding: 14px 16px;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            font-size: 0.95rem;
            color: #0a0a0a;
            background: #fafafa;
            transition: all 0.3s ease;
            font-family: inherit;
          }

          .form-field input:focus,
          .form-field textarea:focus {
            outline: none;
            border-color: #0a0a0a;
            background: white;
            box-shadow: 0 0 0 3px rgba(10, 10, 10, 0.05);
          }

          .form-field input::placeholder,
          .form-field textarea::placeholder {
            color: #aaa;
          }

          .form-field textarea {
            resize: vertical;
            min-height: 120px;
          }

          .submit-btn {
            background: #0a0a0a;
            color: white;
            border: none;
            padding: 16px 32px;
            border-radius: 50px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            align-self: flex-end;
            transition: all 0.3s ease;
          }

          .submit-btn:hover {
            background: #2a2a2a;
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
          }

          .submit-btn svg {
            transition: transform 0.3s ease;
          }

          .submit-btn:hover svg {
            transform: translateX(4px);
          }

          @media (max-width: 1024px) {
            .contact-container {
              grid-template-columns: 1fr;
              gap: 60px;
            }

            .contact-info {
              padding-right: 0;
            }

            .contact-title {
              font-size: 2.5rem;
            }
          }

          @media (max-width: 768px) {
            .contact-section {
              padding: 60px 20px;
            }

            .contact-title {
              font-size: 2rem;
            }

            .contact-form-wrapper {
              padding: 32px 24px;
            }

            .form-row {
              grid-template-columns: 1fr;
              gap: 24px;
            }

            .submit-btn {
              width: 100%;
            }
          }
        `}</style>
      </section>
      <Footer />
    </main>
  );
};

export default Home;
