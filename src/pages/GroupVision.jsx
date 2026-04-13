import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../css/group-vision.css';

const GroupVision = () => {
  return (
    <main className="group-vision-page">
      <Navbar />

      <section className="vision-hero">
        <div className="vision-container">
          <span className="vision-badge">About • Group Vision</span>
          <h1>Building an Integrated Multi-Sector Ecosystem</h1>
          <p>
            We are a multi-sector holding company with fully structured subsidiaries across technology, mobility, engineering, real estate, manufacturing, education and smart agriculture, building an integrated ecosystem from production to distribution.
          </p>
          <p>
            Our end-to-end ecosystem provides full value chain control from production to distribution across Africa, leveraging strong assets and diversified operations.
          </p>
          <p>
            Pan-African expansion is enabled by AfCFTA, giving us access to a 1.3B+ population and cross-border manufacturing and distribution advantages.
          </p>
        </div>
      </section>

      <section className="vision-content">
        <div className="vision-container">
          <div className="vision-section">
            <h2>Strategic Platforms</h2>
            <p>
              These strategic platforms represent the group's scale agenda across talent,
              production, logistics, and sector integration.
            </p>

            <div className="platform-grid">
              <article className="platform-card">
                <h3>GUE Mobility Limited</h3>
                <p>Development of mobility systems and transport solutions including:</p>
                <ul>
                  <li>Fleet management platforms</li>
                  <li>Vehicle refurbishment programs</li>
                  <li>Commercial transport solutions</li>
                  <li>Smart mobility systems</li>
                </ul>
              </article>

              <article className="platform-card">
                <h3>GUE Smart Farming Ltd</h3>
                <p>Smart agriculture development including:</p>
                <ul>
                  <li>Smart cultivation systems</li>
                  <li>Agro-processing support</li>
                  <li>Farm infrastructure modernization</li>
                  <li>Agri-distribution integration</li>
                </ul>
              </article>

              <article className="platform-card">
                <h3>GUE Educational Limited</h3>
                <p>Education and workforce platforms including:</p>
                <ul>
                  <li>Technical and vocational training</li>
                  <li>Workforce upskilling programs</li>
                  <li>STEM and digital education pathways</li>
                </ul>
              </article>

              <article className="platform-card">
                <h3>GUE Industrial Parks Ltd</h3>
                <p>Development of industrial infrastructure including:</p>
                <ul>
                  <li>Industrial parks</li>
                  <li>Manufacturing clusters</li>
                  <li>Logistics hubs</li>
                  <li>Production and warehousing facilities</li>
                </ul>
              </article>
            </div>

            <p className="platform-note">
              These platforms represent core engines of the group's long-term strategic direction.
            </p>
          </div>

          <div className="vision-section group-structure-block">
            <h2>Group Structure</h2>
            <div className="structure-node">
              <span>Holding Company</span>
              <strong>GUE Group Limited</strong>
            </div>
            <div className="structure-grid">
              <div>
                <h3>Operating Subsidiaries</h3>
                <ul>
                  <li>GUE Cyber Limited (Digital Systems)</li>
                  <li>GUE Engineering Limited (Engineering and Mobility)</li>
                  <li>GUE Realty Limited (Infrastructure and Real Estate)</li>
                  <li>GUE Mobility Limited (Fleet and Transport Solutions)</li>
                  <li>GUE Industrial Parks Ltd (Industrial Infrastructure)</li>
                  <li>GUE Educational Limited (Education and Workforce Development)</li>
                  <li>GUE Smart Farming Ltd (Smart Agriculture)</li>
                </ul>
              </div>
              <div>
                <h3>Strategic Integration Themes</h3>
                <ul>
                  <li>Production-to-distribution integration</li>
                  <li>Industrial talent and education pipelines</li>
                  <li>Mobility-enabled commerce and logistics</li>
                  <li>Smart agriculture and food systems</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default GroupVision;

