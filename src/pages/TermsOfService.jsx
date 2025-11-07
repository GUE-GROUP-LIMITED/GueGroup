import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/index.css';
import '../css/Hero.css';

const TermsOfService = () => {
  return (
    <>
      <Navbar />
  <section className="hero-section" style={{ background: 'linear-gradient(135deg, #0d3d3d 0%, #1a5555 100%)' }}>
        <div className="policy-card container">
        <h1>Terms of Service</h1>

        <p>Last updated: 7 November 2025</p>

        <p>
          These Terms of Service ("Terms") govern your access to and use of the GUE Group website
          located at this domain (the "Site"). By using the Site you agree to these Terms. If you do
          not agree, do not use the Site.
        </p>

        <h2>Permitted use</h2>
        <p>
          The Site is provided for informational purposes about GUE Group and its subsidiaries.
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
          any third-party rights. By submitting information you grant GUE Group a non-exclusive,
          royalty-free, worldwide license to use the content for the purposes of responding to your
          enquiry and providing the requested services.
        </p>

        <h2>Intellectual property</h2>
        <p>
          All site content (including text, images, logos and design) is the property of GUE Group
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
          fullest extent permitted by law, GUE Group disclaims all warranties, express or implied,
          including but not limited to merchantability, fitness for a particular purpose, and
          non-infringement.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, GUE Group shall not be liable for any indirect,
          incidental, special or consequential losses arising out of or in connection with your
          use of the Site. Our total liability for direct losses shall not exceed the amount you
          have paid us in the preceding twelve (12) months (if any), or where no payment has been
          made, a reasonable sum determined by applicable law.
        </p>

        <h2>Indemnity</h2>
        <p>
          You agree to indemnify and hold GUE Group and its officers, directors and employees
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
          For questions about these Terms, contact us at <a href="mailto:info@gueplc.com">info@gueplc.com</a>.
        </p>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default TermsOfService;
