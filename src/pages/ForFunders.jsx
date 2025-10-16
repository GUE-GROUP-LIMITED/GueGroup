import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import companies from '../data/companies';

const ForFunders = () => {
  return (
    <main>
      <Navbar />
      <section style={{padding: '48px 20px', background: '#f8fafc', minHeight: '70vh'}}>
        <div style={{maxWidth: 1100, margin: '0 auto'}}>
          <h1>For Funders & Partners</h1>
          <p style={{color: '#555'}}>This page summarises how each GUE Group company aligns to major development finance programs (BOI, BOA) and suggested CAC registration wording to streamline funding applications.</p>

          <div style={{display: 'grid', gap: 18, marginTop: 24}}>
            {companies.map((c) => (
              <div key={c.slug} style={{padding: 18, borderRadius: 10, background: '#fff', boxShadow: '0 6px 20px rgba(0,0,0,0.06)'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  <img src={c.logo} alt={`${c.name} logo`} style={{width:56,height:56,borderRadius:8}} />
                  <div>
                    <h3 style={{margin: 0}}>{c.name}</h3>
                    <p style={{margin: 0, color: '#666'}}>{c.short}</p>
                  </div>
                </div>

                <div style={{marginTop:12}}>
                  <strong>Aligned programs</strong>
                  <ul>
                    {c.alignedPrograms && c.alignedPrograms.map((ap, i) => (
                      <li key={i}><strong>{ap.bank}</strong>: {ap.programs.join(', ')} {ap.link && (<a href={ap.link} target="_blank" rel="noopener noreferrer" style={{marginLeft:8}}>learn more</a>)}</li>
                    ))}
                  </ul>
                </div>

                {c.suggestedCAC && (
                  <div style={{marginTop:12}}>
                    <strong>Suggested CAC description</strong>
                    <p style={{margin:0}}>{c.suggestedCAC}</p>
                  </div>
                )}

                {c.contact && (
                  <div style={{marginTop:12}}>
                    <strong>Contact</strong>
                    <p style={{margin:0}}>{c.contact.name} • <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a> • {c.contact.phone}</p>
                  </div>
                )}

                {c.templateDownload && (
                  <div style={{marginTop:12}}>
                    <a href={c.templateDownload} download className="btn btn-primary">Download application template</a>
                  </div>
                )}

              </div>
            ))}
          </div>

          <div style={{marginTop:24}}>
            <p style={{color:'#444'}}>If you want, we can create downloadable application templates (cover letter + brief + suggested ask) per company to accelerate funding submissions. Let us know which subsidiaries to prioritise.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default ForFunders;
