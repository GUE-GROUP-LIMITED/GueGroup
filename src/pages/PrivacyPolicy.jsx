import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/policy.css';

const PrivacyPolicy = () => {
  return (
    <main className="policy-page">
      <Navbar />

      {/* Hero */}
      <section className="policy-hero">
        <div className="policy-hero-container">
          <span className="policy-badge">Legal</span>
          <h1>Privacy Policy</h1>
          <p>How Gue Group Limited collects and protects personal information</p>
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
              Gue Group Limited ("we", "us", "our") is committed to protecting the privacy and personal
              data of people who visit and interact with our website. This Privacy Policy explains
              how we collect, use, disclose, and protect personal information in line with applicable
              Nigerian data protection legislation and recognized international standards.
            </p>

            <h2>Scope and application</h2>
            <p>
              This policy applies to personal data we collect through our website and any forms,
              emails or other direct communications you send to us. It does not cover data collected
              by third-party websites or services that may be linked from our site.
            </p>

            <h2>Information we collect</h2>
            <p>
              We only collect personal information that you knowingly provide to us when you contact
              us (for example via the contact form or by email). Typical data elements we receive
              include:
            </p>
            <ul>
              <li>your name;</li>
              <li>your email address;</li>
              <li>your phone number (if provided);</li>
              <li>company and job title (optional);</li>
              <li>details of your enquiry or message;</li>
              <li>any files or attachments you send us voluntarily.</li>
            </ul>

            <h2>Cookies and trackers</h2>
            <p>
              We do not use cookies, fingerprinting, analytics trackers or advertising pixels on this
              website. If you reach other domains (for example a third-party site linked from our
              pages), those sites may use cookies; we are not responsible for their practices. See
              our <Link to="/cookie-policy">Cookie Policy</Link> for more details.
            </p>

            <h2>How we use your information</h2>
            <p>We process the personal information you provide for the following purposes:</p>
            <ul>
              <li>to respond to enquiries and provide the information or services you request;</li>
              <li>to send you transactional messages (for example, to acknowledge receipt of a
                message or to follow up on a request);</li>
              <li>to keep a record of communications for operational, legal or security purposes;</li>
              <li>to comply with legal or regulatory obligations where required.</li>
            </ul>

            <h2>Legal basis</h2>
            <p>
              Where applicable, our lawful basis for processing personal data will typically be:
            </p>
            <ul>
              <li>your consent (you submit your details voluntarily);</li>
              <li>our legitimate interests in managing enquiries and running our operations; or</li>
              <li>compliance with a legal obligation where required by law.</li>
            </ul>

            <h2>Sharing and recipients</h2>
            <p>
              We do not sell or rent personal data. We may share information with:
            </p>
            <ul>
              <li>service providers who process data on our behalf (for example, email providers);
                such providers act under our instructions and are subject to confidentiality requirements;</li>
              <li>government or law enforcement bodies if required by law or to protect our legal rights;</li>
              <li>professional advisers (for example legal or tax advisors) where necessary.</li>
            </ul>

            <h2>International transfers</h2>
            <p>
              Personal data you provide may be stored and processed in servers located in other
              jurisdictions. When we transfer personal data across borders, we will ensure an
              adequate level of protection by relying on lawful transfer mechanisms and appropriate
              safeguards in accordance with applicable laws and recognized international standards.
            </p>

            <h2>Data retention</h2>
            <p>
              We retain personal data only for as long as is necessary to fulfil the purposes set out
              in this policy and to satisfy legal, accounting or reporting obligations. When data is
              no longer required we will securely delete or anonymize it.
            </p>

            <h2>Your rights</h2>
            <p>
              Depending on the law that applies, you may have rights including to:
            </p>
            <ul>
              <li>request access to the personal data we hold about you;</li>
              <li>request correction of inaccurate or incomplete data;</li>
              <li>request restriction of processing or object to processing in certain circumstances;</li>
              <li>request erasure of personal data (where there is no overriding legal requirement to
                retain it); and</li>
              <li>request a copy of your personal data in a structured, commonly used format.</li>
            </ul>
            <p>
              To exercise these rights please contact us at <a href="mailto:info@guegroup.com">info@guegroup.com</a>.
            </p>

            <h2>Security</h2>
            <p>
              We implement reasonable technical and organizational measures to protect personal
              information against unauthorized access, disclosure, alteration or destruction. However,
              no electronic transmission or storage can be guaranteed to be 100% secure.
            </p>

            <h2>Children</h2>
            <p>
              Our website is not intended for use by children under 16. We do not knowingly collect
              personal information from children. If you believe we have received information about a
              child in error please contact us and we will take steps to delete it.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              We may update this policy from time to time. When we do, we will post the updated
              version on this page with a revised "last updated" date.
            </p>

            <h2>Contact</h2>
            <p>
              If you have questions about this Privacy Policy or our processing practices, please
              contact us at <a href="mailto:info@guegroup.com">info@guegroup.com</a> or write to:
            </p>
            <address>
              Gue Group Limited<br />
              Suite 19, Paper House &amp; Office Suites<br />
              No. 14 Balewa Crescent, High Level<br />
              Makurdi, Benue State, Nigeria
            </address>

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

export default PrivacyPolicy;

