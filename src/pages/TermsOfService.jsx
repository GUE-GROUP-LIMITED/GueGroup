import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/policy.css';

const TermsOfService = () => {
  return (
    <main className="policy-page">
      <Navbar />

      {/* Hero */}
      <section className="policy-hero">
        <div className="policy-hero-container">
          <span className="policy-badge">Legal</span>
          <h1>Terms of Service</h1>
          <p>Please read these terms carefully before using our services</p>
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
              These Terms of Service ("Terms") govern your access to and use of the GUE GROUP LIMITED website
              located at this domain (the "Site"). By using the Site you agree to these Terms. If you do
              not agree, do not use the Site.
            </p>

            <h2>Permitted use</h2>
            <p>
              The Site is provided for informational purposes about GUE GROUP LIMITED and its subsidiaries.
              You may view, download and print content from the Site for your personal, non-commercial
              use provided you keep all copyright and other proprietary notices intact.
            </p>

            <h2>Prohibited conduct</h2>
            <p>
              You must not use the Site to: (a) post or transmit unlawful, threatening, libelous,
              obscene, or obscene material; (b) impersonate another person or entity; (c) interfere
              with or disrupt the Site or servers; or (d) collect or harvest personal data from other
              users without their consent.
            </p>

            <h2>User submissions</h2>
            <p>
              When you submit information to us (for example via the contact form or by email) you
              warrant that you have the right to provide that information and that it does not violate
              any third-party rights. By submitting information you grant GUE GROUP LIMITED a non-exclusive,
              royalty-free, worldwide license to use the content for the purposes of responding to your
              enquiry and providing the requested services.
            </p>

            <h2>Intellectual property</h2>
            <p>
              All site content (including text, images, logos and design) is the property of GUE GROUP LIMITED
              or its licensors and is protected by copyright, trademark and other intellectual property
              laws. You may not reproduce, distribute, modify or create derivative works from our
              content without our prior written consent, except as permitted above for personal use.
            </p>

            <h2>Third-party links</h2>
            <p>
              The Site may contain links to third-party websites. Those links are provided for
              convenience only. We do not control and are not responsible for the content, privacy
              practices or availability of third-party websites.
            </p>

            <h2>Disclaimer of warranties</h2>
            <p>
              The Site is provided "as is" and "as available" without warranties of any kind. To the
              fullest extent permitted by law, GUE GROUP LIMITED disclaims all warranties, express or implied,
              including but not limited to merchantability, fitness for a particular purpose, and
              non-infringement.
            </p>

            <h2>Limitation of liability</h2>
            <p>
              To the extent permitted by law, GUE GROUP LIMITED shall not be liable for any indirect,
              incidental, special or consequential losses arising out of or in connection with your
              use of the Site. Our total liability for direct losses shall not exceed the amount you
              have paid us in the preceding twelve (12) months (if any), or where no payment has been
              made, a reasonable sum determined by applicable law.
            </p>

            <h2>Indemnity</h2>
            <p>
              You agree to indemnify and hold GUE GROUP LIMITED and its officers, directors and employees
              harmless from any claim, loss, liability, cost or expense (including reasonable legal
              fees) arising out of your use of the Site or any breach of these Terms.
            </p>

            <h2>Governing law and dispute resolution</h2>
            <p>
              These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes
              arising under or in connection with these Terms shall be subject to the exclusive
              jurisdiction of the courts of Nigeria, unless the parties agree otherwise in writing.
            </p>

            <h2>Changes to these Terms</h2>
            <p>
              We may revise these Terms at any time. Updated versions will be posted on this page with
              a new "Last updated" date. Your continued use after changes means you accept the new
              Terms.
            </p>

            <h2>Contact</h2>
            <p>
              For questions about these Terms, contact us at <a href="mailto:info@guegroup.com">info@guegroup.com</a>.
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

export default TermsOfService;

