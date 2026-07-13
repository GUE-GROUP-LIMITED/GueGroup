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
          <span className="vision-badge">Group Vision</span>
          <h1>Building a Connected Group of Operating Companies</h1>
          <p>
            Gue Group Limited is a multi-sector holding company with operating companies across
            technology, mobility, engineering, real estate, manufacturing, education, and smart agriculture.
          </p>
          <p>
            The Group is structured to connect capability, capital, and delivery across the portfolio.
          </p>
          <p>
            That structure supports long-term expansion across Nigeria, Belgium, and wider markets.
          </p>
        </div>
      </section>

      <section className="vision-content">
        <div className="vision-container">
          <div className="vision-section">
            <h2>Strategic Platforms</h2>
            <p>
              These platforms represent the Group’s scale agenda across talent, production,
              logistics, and sector integration.
            </p>

            <div className="platform-grid">
              <article className="platform-card">
                <h3>Gue Mobility Limited</h3>
                <p>Mobility and transport solutions including:</p>
                <ul>
                  <li>Fleet management platforms</li>
                  <li>Vehicle refurbishment programs</li>
                  <li>Commercial transport solutions</li>
                  <li>Smart mobility systems</li>
                </ul>
              </article>

              <article className="platform-card">
                <h3>Gue Smart Farming Ltd</h3>
                <p>Smart agriculture development including:</p>
                <ul>
                  <li>Smart cultivation systems</li>
                  <li>Agro-processing support</li>
                  <li>Farm infrastructure modernization</li>
                  <li>Agri-distribution integration</li>
                </ul>
              </article>

              <article className="platform-card">
                <h3>Gue Educational Limited</h3>
                <p>Education and workforce platforms including:</p>
                <ul>
                  <li>Technical and vocational training</li>
                  <li>Workforce upskilling programs</li>
                  <li>STEM and digital education pathways</li>
                </ul>
              </article>

              <article className="platform-card">
                <h3>Gue Industrial Parks Ltd</h3>
                <p>Industrial infrastructure including:</p>
                <ul>
                  <li>Industrial parks</li>
                  <li>Manufacturing clusters</li>
                  <li>Logistics hubs</li>
                  <li>Production and warehousing facilities</li>
                </ul>
              </article>
            </div>

            <p className="platform-note">
              These platforms are part of the Group’s long-term operating model.
            </p>
          </div>

          <div className="vision-section group-structure-block">
            <h2>Group Structure</h2>
            <div className="structure-node">
              <span>Holding Company</span>
              <strong>Gue Group Limited</strong>
            </div>
            <div className="structure-grid">
              <div>
                <h3>Operating Companies</h3>
                <ul>
                  <li>Gue Cyber Limited (Digital Systems)</li>
                  <li>Gue Engineering Limited (Engineering and Mobility)</li>
                  <li>Gue Realty Limited (Infrastructure and Real Estate)</li>
                  <li>Gue Mobility Limited (Fleet and Transport Solutions)</li>
                  <li>Gue Industrial Parks Ltd (Industrial Infrastructure)</li>
                  <li>Gue Educational Limited (Education and Workforce Development)</li>
                  <li>Gue Smart Farming Ltd (Smart Agriculture)</li>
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

