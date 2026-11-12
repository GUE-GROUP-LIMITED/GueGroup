import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';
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
            Gue Group Limited is a Nigerian holding company with eight operating companies across
            technology, mobility, software engineering, real estate, manufacturing, education,
            smart agriculture, and financial inclusion.
          </p>
          <p>
            The Group is structured to connect capability, capital, and delivery across the portfolio.
          </p>
          <p>
            That structure supports long-term growth across Nigeria.
          </p>
        </div>
      </section>

      <section className="vision-content">
        <div className="vision-container">
          <div className="vision-section">
            <h2>Operating Companies</h2>
            <p>
              Each subsidiary focuses on its own sector. Gue Educational’s Skills Training Center
              is an education initiative, not a separate subsidiary.
            </p>

            <div className="operating-companies-grid">
              {companies.map((company) => (
                <article className="operating-company-card" key={company.slug}>
                  <span>{company.category}</span>
                  <h3>{company.name}</h3>
                  <p>{company.description}</p>
                  <a href={company.url} target="_blank" rel="noopener noreferrer">
                    Visit website
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default GroupVision;
