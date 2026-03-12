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
          <h1>Building a technology, engineering, and infrastructure ecosystem</h1>
          <p>
            GUE Group is building a technology, engineering, and infrastructure ecosystem
            designed to support Africa's industrial growth and global competitiveness.
          </p>
          <p>
            The group integrates digital intelligence, industrial engineering, and infrastructure
            development to deliver scalable solutions across multiple sectors.
          </p>
          <p>
            Our long-term goal is to develop platforms that support innovation, manufacturing,
            mobility, and logistics across Africa and international markets.
          </p>
        </div>
      </section>

      <section className="vision-content">
        <div className="vision-container">
          <div className="vision-section">
            <h2>Future Strategic Platforms</h2>
            <p>
              The following strategic platforms represent the long-term expansion initiatives of
              GUE Group. These platforms will drive innovation, industrial development, and
              infrastructure growth.
            </p>

            <div className="platform-grid">
              <article className="platform-card">
                <h3>GUE Mobility</h3>
                <p>Development of mobility systems and transport solutions including:</p>
                <ul>
                  <li>Fleet management platforms</li>
                  <li>Vehicle refurbishment programs</li>
                  <li>Commercial transport solutions</li>
                  <li>Smart mobility systems</li>
                </ul>
              </article>

              <article className="platform-card">
                <h3>GUE Manufacturing</h3>
                <p>Development of manufacturing capabilities including:</p>
                <ul>
                  <li>Vehicle assembly</li>
                  <li>Industrial equipment fabrication</li>
                  <li>Mechanical and industrial manufacturing</li>
                  <li>Engineering production systems</li>
                </ul>
              </article>

              <article className="platform-card">
                <h3>GUE Energy</h3>
                <p>Future development of energy technologies including:</p>
                <ul>
                  <li>Electric mobility infrastructure</li>
                  <li>Battery systems</li>
                  <li>Clean energy technology platforms</li>
                </ul>
              </article>

              <article className="platform-card">
                <h3>GUE Industrial Park</h3>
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
              These platforms are currently under development and represent the long-term strategic
              direction of the group.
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
                <h3>Operating Businesses</h3>
                <ul>
                  <li>GUE Cyber Limited (Digital Systems)</li>
                  <li>GUE Engineering Limited (Engineering and Mobility)</li>
                  <li>GUE Realty Ltd (Infrastructure and Real Estate)</li>
                  <li>GUE Industries Limited (Manufacturing and Process Operations)</li>
                </ul>
              </div>
              <div>
                <h3>Future Strategic Platforms</h3>
                <ul>
                  <li>GUE Mobility</li>
                  <li>GUE Manufacturing</li>
                  <li>GUE Energy</li>
                  <li>GUE Industrial Park</li>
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
