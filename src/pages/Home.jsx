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
      <section className="contact py-5" id="contact">
        <div className="container">
          <h2 className="$animate-on-scroll">Contact Us</h2>
          <p className="$animate-on-scroll">
            If you have any questions or want to learn more, feel free to
            contact us:
          </p>
          <form
            action="https://formspree.io/f/manyjvbb"
            method="POST"
            className="contact-form $animate-on-scroll"
          >
            {/* Full Name Field */}
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="Your Full Name"
                required
              />
            </div>

            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="Your Email Address"
                required
              />
            </div>

            {/* Message Field */}
            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                className="form-control"
                rows="4"
                placeholder="Type your message here"
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button type="submit" className="btn btn-primary btn-lg">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Home;
