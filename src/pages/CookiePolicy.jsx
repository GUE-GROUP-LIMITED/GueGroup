import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/policy.css';

const CookiePolicy = () => {
  return (
    <main className="policy-page">
      <Navbar />

      {/* Hero */}
      <section className="policy-hero">
        <div className="policy-hero-container">
          <span className="policy-badge">Legal</span>
          <h1>Cookie Policy</h1>
          <p>How Gue Group Limited handles cookies and tracking on this website</p>
        </div>
      </section>

      {/* Content */}
      <section className="policy-content">
        <div className="policy-container">
          <div className="policy-card">

            <div className="policy-meta">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>Last updated: 7 November 2025</span>
            </div>

            <p>
              Gue Group Limited does not use cookies, analytics trackers, advertising pixels or similar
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
              at <a href="mailto:info@guegroup.com">info@guegroup.com</a>.
            </p>

            <Link to="/" className="back-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default CookiePolicy;
