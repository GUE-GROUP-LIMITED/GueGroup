import { useEffect } from 'react';

// Use public/ URLs for images (Vite serves public directory at root)
const img1 = '/img/img (1).jpg'
const img2 = '/img/img (2).jpg'
const img3 = '/img/img (3).jpg'

const About = () => {
  useEffect(() => {
    // Scroll animation observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
        }
      });
    }, observerOptions);

    // Observe all elements with $animate-on-scroll class
    const elements = document.querySelectorAll('.\\$animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Header Section */}
        <div className="about-header">
          <h1 className="about-title">About GUE Group</h1>
          <p className="about-subtitle">A family of specialist companies bringing technology, engineering and property expertise to businesses and institutions. Each subsidiary is aligned to development finance programs (BOI/BOA) to accelerate funding and project delivery.</p>
        </div>

        {/* Group overview and subsidiaries */}
        <div className="group-overview mb-5 $animate-on-scroll">
          <p>
            GUE Group is a purpose-driven corporate group that combines focused expertise across cybersecurity, systems engineering,
            education and real estate. We operate as a set of specialist companies that collaborate when projects require multi-disciplinary skills,
            while each company remains deeply expert in its domain.
          </p>

          <div>
            <h3 className='text-white'>Our companies and focus areas</h3>
            <ul>
              <li><strong>GUE Cyber Limited</strong> — managed cybersecurity, threat assessment, incident response, and secure CBT deployments.</li>
              <li><strong>GUE Engineering Limited</strong> — systems design, automation, software engineering and professional IT training (formerly Code-Snippet Enterprise).</li>
              <li><strong>GUE Realty Limited</strong> — property development, asset management, facilities services and lease administration.</li>
              <li><strong>Aliwe &amp; Gyuve-Ado Ltd</strong> — education platforms, workforce training, agro-manufacturing support and consultancy.</li>
            </ul>
          </div>

          <div className="text-center">
            <h2 className="$animate-on-scroll" style={{color: 'white'}}>What we do</h2>
            <p className="$animate-on-scroll">We help organisations secure systems, build resilient infrastructure, and unlock operational efficiency through practical, outcome-focused solutions.</p>
            <a href="/services" className="btn btn-secondary mt-3">Explore Services</a>
          </div>
        </div>

        {/* Company Journey Section */}
        {/* Our Journey Section */}
        <div className="company-journey">
          <div className="journey-grid">
            {/* Left Side - Stats and Image */}
            <div className="journey-left $animate-on-scroll">
              <div className="stats-card">
                <div className="stat-item">
                  <span className="stat-label">Total Projects</span>
                  <span className="stat-value">1475 <span className="stat-unit">+ nos</span></span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Clients</span>
                  <span className="stat-value">100+</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">IT Partners</span>
                  <span className="stat-value">15%</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">IT Solutions</span>
                  <span className="stat-value">10%</span>
                </div>
              </div>
              
              <div className="chart-visual">
                <img src="/img/scale-squares-svgrepo-com.svg" alt="Growth Chart" className="chart-icon" />
                <div className="chart-bars">
                  <div className="bar" style={{height: '60%'}}></div>
                  <div className="bar" style={{height: '80%'}}></div>
                  <div className="bar" style={{height: '100%'}}></div>
                  <div className="bar" style={{height: '70%'}}></div>
                </div>
                <div className="chart-label">
                  <h3>1951+</h3>
                  <p>Total Projects & Solutions Delivered</p>
                </div>
              </div>
            </div>

            {/* Right Side - Benefits */}
            <div className="journey-right">
              <h2 className="benefits-title $animate-on-scroll">
                How we deliver measurable impact
              </h2>
              <p className="benefits-subtitle $animate-on-scroll">
                We combine domain expertise with practical delivery practices to reduce risk, accelerate outcomes and improve long-term resilience.
              </p>

              <div className="benefits-list">
                <div className="benefit-item $animate-on-scroll">
                  <div className="benefit-icon">●</div>
                  <div className="benefit-content">
                    <h4>Reduce risk and increase security</h4>
                    <p>We secure critical systems and processes with practical controls, monitoring and response capabilities that scale with your needs.</p>
                  </div>
                </div>

                <div className="benefit-item $animate-on-scroll">
                  <div className="benefit-icon">●</div>
                  <div className="benefit-content">
                    <h4>Improve operational efficiency</h4>
                    <p>Our engineering and process work reduces waste and accelerates time-to-value for operational teams.</p>
                  </div>
                </div>

                <div className="benefit-item $animate-on-scroll">
                  <div className="benefit-icon">●</div>
                  <div className="benefit-content">
                    <h4>Build capabilities</h4>
                    <p>Through training and advisory services we transfer skills to your teams so improvements are sustainable.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission / Vision / Values */}
        <div className="mission-values-section $animate-on-scroll">
          <div className="mission-header">
            <h2>Our Purpose and Values</h2>
            <p>To enable organisations to operate securely and efficiently by combining specialist teams, practical delivery and measurable outcomes.</p>
          </div>

          <div className="values-grid">
            <div className="value-card $animate-on-scroll">
              <div className="card-icon-row">
                <div className="card-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <div className="card-arrow">↗</div>
              </div>
              <h3>Vision</h3>
              <p>Be the trusted group for practical technology and property solutions across the region.</p>
            </div>

            <div className="value-card $animate-on-scroll">
              <div className="card-icon-row">
                <div className="card-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M9 3v18"/>
                    <path d="M15 3v18"/>
                  </svg>
                </div>
                <div className="card-arrow">↗</div>
              </div>
              <h3>Mission</h3>
              <p>Deliver reliable, secure and outcome-oriented services through focused subsidiaries and collaborative delivery.</p>
            </div>

            <div className="value-card $animate-on-scroll">
              <div className="card-icon-row">
                <div className="card-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
                <div className="card-arrow">↗</div>
              </div>
              <h3>Values</h3>
              <p>Practicality • Trust • Expertise • Accountability</p>
            </div>
          </div>
        </div>

        {/* Educational services moved to the Services page for greater focus */}

        {/* Company History Section */}
        <div className="company-history">
          <div className="history-layout">
            {/* Left Side - Image */}
            <div className="history-image $animate-on-scroll">
              <img src={img1} alt="Our Journey" />
            </div>

            {/* Right Side - Content */}
            <div className="history-content $animate-on-scroll">
              <h2>Our Journey</h2>
              <p>
                Our story began in Makurdi in 2010 with a small IT training and support business. Over the following decade we evolved
                into a group structure that supports clients across technology and property sectors.
              </p>

              <p>
                Key milestones:
                <ul>
                  <li>2010 — Founded as Gabbito ICT World (IT support & training)</li>
                  <li>2020 — Launched Code-Snippet Enterprise (software development)</li>
                  <li>2024 — Registered Aliwe &amp; Gyuve-Ado Ltd (education & consultancy)</li>
                  <li>2025 — Formed GUE Engineering Limited and GUE Realty Limited to focus on engineering and property services</li>
                </ul>
              </p>

              <p className="history-quote">
                <em>
                  From local training to a group of specialist companies — we build practical solutions that protect, improve and
                  scale the operations of our clients.
                </em>
              </p>
            </div>
          </div>
        </div>

        {/* Executive Team */}
        <div className="executive-team $animate-on-scroll" style={{marginTop: 40}}>
          <h2>Executive Team</h2>
          <p className="$animate-on-scroll">Our leadership brings together operational experience and technical depth.</p>
          <div className="team-grid">
            {/* Render team from data */}
            {(() => {
              try {
                const team = require('../data/team').default;
                return team.map((member, idx) => (
                  <div key={idx} className="team-card $animate-on-scroll">
                    <div className="team-photo">
                      <img src={member.photo} alt={`${member.name} photo`} onError={(e)=>{e.target.style.display='none'}} />
                    </div>
                    <h4>{member.name}</h4>
                    <p className="team-role">{member.role}</p>
                    <p className="team-bio">{member.bio}</p>
                  </div>
                ));
              } catch (err) {
                return null;
              }
            })()}
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Inline styles updated to improve contrast: make text white and darken previously light sections
           Reason: ensure readability across sections (company journey, educational services, history, stats)
        */

        .$animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .$animate-on-scroll.animate-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .about-section {
          background: linear-gradient(135deg, #0d3d3d 0%, #1a5555 100%);
          min-height: 100vh;
          padding: 80px 20px;
          color: #ffffff;
        }

        .about-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .about-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .about-title {
          font-size: 2.5rem;
          font-weight: 600;
          line-height: 1.2;
          margin-bottom: 16px;
          color: #ffffff;
        }

        .about-subtitle {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.85);
          font-weight: 300;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 80px;
        }

        .service-card {
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 32px 24px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .service-card:hover {
          background: rgba(255, 255, 255, 0.06);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        }

        .service-icon-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .service-icon {
          font-size: 2rem;
          color: #ffffff;
        }

        .service-arrow {
          font-size: 1.5rem;
          color: rgba(255, 255, 255, 0.7);
          transition: transform 0.3s ease;
        }

        .service-card:hover .service-arrow {
          transform: translate(4px, -4px);
        }

        .service-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 12px;
          color: #ffffff;
        }

        .service-description {
          font-size: 0.95rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
        }

        /* Company Journey Section - darkened for readability */
        .company-journey {
          background: linear-gradient(180deg, rgba(7,10,13,0.9), rgba(13,20,28,0.95));
          color: rgba(255,255,255,0.95);
          padding: 80px 40px;
          margin-top: 0;
        }

        .journey-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .journey-left {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .stats-card {
          background: rgba(255,255,255,0.03);
          padding: 24px;
          border-radius: 12px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          border: 1px solid rgba(255,255,255,0.04);
        }

        .stat-item {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.7);
          margin-bottom: 8px;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
        }

        .stat-unit {
          font-size: 0.9rem;
          font-weight: 400;
          color: rgba(255,255,255,0.75);
        }

        .chart-visual {
          background: rgba(255,255,255,0.03);
          padding: 32px;
          border-radius: 12px;
          position: relative;
          border: 1px solid rgba(255,255,255,0.04);
        }

        .chart-icon {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 40px;
          height: 40px;
          opacity: 0.18;
          filter: brightness(1.6) saturate(0.8);
        }

        .chart-bars {
          display: flex;
          gap: 12px;
          align-items: flex-end;
          height: 120px;
          margin-bottom: 20px;
        }

        .bar {
          flex: 1;
          background: linear-gradient(to top, #2563eb, #60a5fa);
          border-radius: 4px;
          min-height: 40px;
        }

        .chart-label h3 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 8px 0;
        }

        .chart-label p {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.8);
          margin: 0;
        }

        .journey-right {
          color: rgba(255,255,255,0.95);
        }

        .benefits-title {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 16px;
          line-height: 1.3;
        }

        .benefits-subtitle {
          font-size: 1rem;
          color: rgba(255,255,255,0.85);
          margin-bottom: 32px;
        }

        .benefits-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .benefit-item {
          display: flex;
          gap: 16px;
        }

        .benefit-icon {
          width: 24px;
          height: 24px;
          background: #2563eb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
          font-size: 0.8rem;
        }

        .benefit-content h4 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 8px 0;
        }

        .benefit-content p {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.6;
          margin: 0;
        }

        /* Educational Services Section - dark background */
        .educational-services {
          background: rgba(7,10,13,0.95);
          padding: 80px 40px;
          color: rgba(255,255,255,0.95);
          border-top: 1px solid rgba(255,255,255,0.03);
        }

        .services-grid-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          max-width: 1200px;
          margin: 0 auto;
          align-items: center;
        }

        .services-content h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 20px;
        }

        .services-intro {
          font-size: 1rem;
          color: rgba(255,255,255,0.85);
          margin-bottom: 32px;
          line-height: 1.6;
        }

        .edu-benefits {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 24px;
        }

        .edu-benefit-item {
          display: flex;
          gap: 16px;
        }

        .edu-icon {
          width: 24px;
          height: 24px;
          background: #2563eb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
          font-size: 0.8rem;
        }

        .edu-benefit-item h4 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 8px 0;
        }

        .edu-benefit-item p {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.6;
          margin: 0;
        }

        .services-conclusion {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.6;
        }

        .services-image img {
          width: 100%;
          height: auto;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        }

        /* Company History Section - dark */
        .company-history {
          background: linear-gradient(180deg, rgba(8,10,14,0.95), rgba(16,24,32,0.98));
          padding: 80px 40px;
          color: rgba(255,255,255,0.95);
        }

        .history-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          max-width: 1200px;
          margin: 0 auto;
          align-items: center;
        }

        .history-image img {
          width: 100%;
          height: auto;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        }

        .history-content h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 24px;
        }

        .history-content p {
          font-size: 1rem;
          color: rgba(255,255,255,0.85);
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .history-quote {
          font-style: italic;
          color: #ffffff;
          background: rgba(255,255,255,0.03);
          padding: 24px;
          border-radius: 8px;
          border-left: 4px solid #2563eb;
        }

        /* Mission Values Section */
        .mission-values-section {
          padding: 80px 40px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .mission-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .mission-header h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 16px;
        }

        .mission-header p {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.85);
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-top: 40px;
        }

        .value-card {
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 32px 24px;
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
        }

        .value-card:hover {
          background: rgba(255, 255, 255, 0.06);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        }

        .card-icon-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .card-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.9);
        }

        .card-arrow {
          font-size: 1.5rem;
          color: rgba(255, 255, 255, 0.6);
          transition: transform 0.3s ease;
        }

        .value-card:hover .card-arrow {
          transform: translate(4px, -4px);
          color: rgba(255, 255, 255, 0.9);
        }

        .value-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 12px;
        }

        .value-card p {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
          margin: 0;
        }

        /* Executive Team Section */
        .executive-team {
          padding: 80px 40px;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }

        .executive-team h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 16px;
        }

        .executive-team > p {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.85);
          margin-bottom: 40px;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 32px;
          margin-top: 40px;
        }

        .team-card {
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 32px 24px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .team-card:hover {
          background: rgba(255, 255, 255, 0.06);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        }

        .team-photo {
          width: 120px;
          height: 120px;
          margin: 0 auto 20px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid rgba(255, 255, 255, 0.1);
        }

        .team-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .team-card h4 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 8px;
        }

        .team-role {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 12px;
        }

        .team-bio {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .about-title {
            font-size: 2rem;
          }

          .services-grid {
            grid-template-columns: 1fr;
          }

          .journey-grid,
          .services-grid-layout,
          .history-layout {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .company-journey,
          .educational-services,
          .company-history {
            padding: 40px 20px;
          }

          .benefits-title,
          .services-content h2,
          .history-content h2 {
            font-size: 1.5rem;
          }

          .chart-label h3 {
            font-size: 2rem;
          }

          .mission-values-section {
            padding: 40px 20px;
          }

          .mission-header h2 {
            font-size: 1.5rem;
          }

          .values-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .value-card {
            padding: 24px 20px;
          }

          .executive-team {
            padding: 40px 20px;
          }

          .executive-team h2 {
            font-size: 1.5rem;
          }

          .team-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
