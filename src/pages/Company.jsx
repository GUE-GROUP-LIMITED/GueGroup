import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import companies from '../data/companies';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const Company = () => {
  const { slug } = useParams();
  const company = companies.find(c => c.slug === slug);

  useEffect(() => {
    if (company && company.name) {
      document.title = `${company.name} — GUE Group`;
    } else {
      document.title = 'GUE Group | IT Training, Software Development, Cybersecurity & Estates';
    }
    return () => {
      document.title = 'GUE Group | IT Training, Software Development, Cybersecurity & Estates';
    };
  }, [company]);

  if (!company) {
    return (
      <main>
        <Navbar />
        <div className="container py-10">
          <h2>Company not found</h2>
          <p>The requested company does not exist.</p>
          <Link to="/services">Back to Services</Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <section className="company-page py-8">
        <div className="container">
          <div style={{display:'flex',gap:16,alignItems:'center'}}>
            <img src={company.logo} alt={`${company.name} logo`} style={{width:72,height:72}} />
            <h1>{company.name}</h1>
          </div>

          <p className="mt-4">{company.short}</p>

          <h3 className="mt-6">Key Services</h3>
          <ul>
            {company.services.map((s, i) => <li key={i}>{s}</li>)}
          </ul>

          {company.legacyServices && (
            <div style={{marginTop:12}}>
              <strong>Technical services (detailed)</strong>
              <ul>
                {company.legacyServices.map((ls, k) => <li key={k}>{ls}</li>)}
              </ul>
            </div>
          )}

          {/* Funding alignment & suggested registration guidance */}
          {company.alignedPrograms && (
            <div className="mt-6">
              <h3>Funding alignment</h3>
              <p>This company is a strong candidate for the following programs and funds — use these to guide loan or grant applications.</p>
              <ul>
                {company.alignedPrograms.map((ap, idx) => (
                  <li key={idx}>
                    <strong>{ap.bank}</strong>: {ap.programs.join(', ')}
                    {ap.bank === 'BOI' && (
                      <div><a href="https://www.boi.ng/" target="_blank" rel="noopener noreferrer">BOI programs & guidance</a></div>
                    )}
                    {ap.bank === 'BOA' && (
                      <div><a href="https://boanig.com/" target="_blank" rel="noopener noreferrer">BOA programs & guidance</a></div>
                    )}
                  </li>
                ))}
              </ul>

              {company.suggestedCAC && (
                <div style={{marginTop:12}}>
                  <h4>Suggested CAC description</h4>
                  <p>{company.suggestedCAC}</p>
                </div>
              )}
            </div>
          )}

          {/* Contact and downloadable template */}
          {company.contact && (
            <div className="mt-6">
              <h3>Contact</h3>
              <p>{company.contact.name} • <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a> • {company.contact.phone}</p>
            </div>
          )}

          {company.templateDownload && (
            <div className="mt-4">
              <a href={company.templateDownload} download className="btn btn-light">Download application template</a>
            </div>
          )}

          <div className="mt-6">
            <a href={company.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" aria-label={`Visit ${company.name} (opens in a new tab)`}>
              Visit {company.name} <i className="bi bi-box-arrow-up-right" style={{marginLeft:8}} aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Company;
