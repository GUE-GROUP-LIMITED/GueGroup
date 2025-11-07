import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/index.css';
import '../css/Hero.css';

const CookiePolicy = () => {
  return (
    <>
      <Navbar />
  <section className="hero-section" style={{ background: 'linear-gradient(135deg, #0d3d3d 0%, #1a5555 100%)' }}>
        <div className="policy-card container">
        <h1>Cookie Policy</h1>

        <p>Last updated: 7 November 2025</p>

        <p>
          GUE Group does not use cookies, analytics trackers, advertising pixels or similar
          technologies on this website. We respect your privacy and do not engage in any
          behavioral tracking on the Site.
        </p>

        <h2>What is a cookie?</h2>
        <p>
          A cookie is a small text file placed on your device when you visit a website. Cookies
          can be used for many purposes such as remembering preferences, keeping you signed in,
          or collecting usage statistics.
        </p>

        <h2>Our use of cookies</h2>
        <p>
          We do not set cookies or use third-party trackers on this Site. The interactive form
          on our contact page submits data directly to our processing endpoint (or email) and
          does not require persistent cookies to function.
        </p>

        <h2>Third-party content</h2>
        <p>
          If you follow links to external websites (for example to a subsidiary site or a
          partner), those third-party sites may set their own cookies. We are not responsible
          for the cookie practices of third parties and recommend you consult their privacy and
          cookie notices.
        </p>

        <h2>Browser controls</h2>
        <p>
          Although we do not use cookies, you can control cookie settings in your browser if you
          wish. To learn more, consult your browser's help pages. Disabling cookies on other
          sites may affect your ability to use those sites.
        </p>

        <h2>Contact</h2>
        <p>
          If you have questions about our use of cookies or privacy practices, please contact us
          at <a href="mailto:info@gueplc.com">info@gueplc.com</a>.
        </p>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default CookiePolicy;
