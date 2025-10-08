import img1 from '../../public/img/img (1).jpg'
import img2 from '../../public/img/img (2).jpg'
import img3 from '../../public/img/img (3).jpg'
const About = () => {
  const services = [
    {
      icon: "✦",
      title: "Software Development",
      description: "Creating custom solutions tailored to your business needs",
      arrow: "↗"
    },
    {
      icon: "⬚",
      title: "Web Design",
      description: "Building modern, responsive, and user-friendly websites",
      arrow: "↗"
    },
    {
      icon: "🔧",
      title: "Cybersecurity Solutions",
      description: "Protecting your digital assets with cutting-edge security measures",
      arrow: "↗"
    },
    {
      icon: "🛡",
      title: "Intranet Development",
      description: "Developing secure internal networks and communication systems",
      arrow: "↗"
    },
    {
      icon: "📦",
      title: "IT Training",
      description: "Comprehensive technology training programs for individuals and organizations",
      arrow: "↗"
    },
    {
      icon: "📊",
      title: "Educational Technology Centers",
      description: "Developing and managing JAMB, NECO, and WAEC CBT centers",
      arrow: "↗"
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Header Section */}
        <div className="about-header">
          <h1 className="about-title">
            Efficient and Integrated<br />
            Technology Services
          </h1>
          <p className="about-subtitle">
            Simplify operations with our efficient, quality-focused services
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card $animate-on-scroll">
              <div className="service-icon-row">
                <span className="service-icon">{service.icon}</span>
                <span className="service-arrow">{service.arrow}</span>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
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
                Key Benefits of Our System for Your Business Efficiency
              </h2>
              <p className="benefits-subtitle $animate-on-scroll">
                Our systems boost productivity, cut costs, and drive business growth
              </p>

              <div className="benefits-list">
                <div className="benefit-item $animate-on-scroll">
                  <div className="benefit-icon">●</div>
                  <div className="benefit-content">
                    <h4>Boosting Quality with Tech</h4>
                    <p>With modern technology, we help you achieve top-product quality. Discover how we can enhance your standards.</p>
                  </div>
                </div>

                <div className="benefit-item $animate-on-scroll">
                  <div className="benefit-icon">●</div>
                  <div className="benefit-content">
                    <h4>Optimized Production Process</h4>
                    <p>Boost factory efficiency and productivity with our innovative solutions. See how the latest technology can maximize your output.</p>
                  </div>
                </div>

                <div className="benefit-item $animate-on-scroll">
                  <div className="benefit-icon">●</div>
                  <div className="benefit-content">
                    <h4>AI-Driven Production</h4>
                    <p>Leverage the power of AI to transform your manufacturing processes, achieving faster and more effective results.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Educational Services Section */}
        <div className="educational-services">
          <div className="services-grid-layout">
            {/* Left Side - Content */}
            <div className="services-content $animate-on-scroll">
              <h2>Educational Technology Excellence</h2>
              <p className="services-intro">
                We are proud to be developing state-of-the-art{" "}
                <strong>Computer-Based Test (CBT) centers</strong> in Wannue, providing modern testing environments for:
              </p>
              
              <div className="edu-benefits">
                <div className="edu-benefit-item">
                  <div className="edu-icon">●</div>
                  <div>
                    <h4>JAMB Examinations</h4>
                    <p>Joint Admissions and Matriculation Board examinations with state-of-the-art facilities</p>
                  </div>
                </div>

                <div className="edu-benefit-item">
                  <div className="edu-icon">●</div>
                  <div>
                    <h4>NECO Assessments</h4>
                    <p>National Examinations Council assessments in secure, reliable environments</p>
                  </div>
                </div>

                <div className="edu-benefit-item">
                  <div className="edu-icon">●</div>
                  <div>
                    <h4>WAEC Tests</h4>
                    <p>West African Examinations Council tests with modern technology infrastructure</p>
                  </div>
                </div>
              </div>

              <p className="services-conclusion">
                These centers provide students with modern, reliable, and secure testing environments, contributing to educational excellence in our community.
              </p>
            </div>

            {/* Right Side - Image */}
            <div className="services-image $animate-on-scroll">
              <img src={img2} alt="Educational Technology" />
            </div>
          </div>
        </div>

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
                GUE Cyber Limited began as an enterprise business under the name{" "}
                <strong>GABBITO ICT WORLD</strong>, originally registered on March 11, 2010, 
                in Makurdi with Registration Number <strong>RC - MK3593</strong>. The company 
                initially focused on offering comprehensive IT support and training services to 
                businesses and individuals in the region.
              </p>

              <p>
                As technology evolved and our expertise expanded, the company transformed into{" "}
                <strong>Gabbito ICT Limited</strong>, broadening our service offerings and 
                establishing a stronger presence in the technology sector.
              </p>

              <p>
                Today, we operate as <strong>GUE CYBER LIMITED</strong>, officially registered 
                on March 15, 2025, with Registration Number <strong>RC - 8341363</strong>. Our 
                evolution reflects our commitment to staying at the forefront of technological 
                advancement and cybersecurity innovation.
              </p>

              <p className="history-quote">
                <em>
                  From humble beginnings to becoming a comprehensive technology solutions provider, 
                  GUE CYBER LIMITED continues to evolve, serving businesses, educational institutions, 
                  and students with cutting-edge IT services and secure learning environments.
                </em>
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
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
          color: rgba(255, 255, 255, 0.8);
          font-weight: 300;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 80px;
        }

        .service-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 32px 24px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .service-card:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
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
          color: rgba(255, 255, 255, 0.6);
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
          color: rgba(255, 255, 255, 0.75);
          margin: 0;
        }

        /* Company Journey Section */
        .company-journey {
          background: #ffffff;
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
          background: #f8f9fa;
          padding: 24px;
          border-radius: 12px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.85rem;
          color: #666;
          margin-bottom: 8px;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #0d2f32;
        }

        .stat-unit {
          font-size: 0.9rem;
          font-weight: 400;
        }

        .chart-visual {
          background: #e8f5e9;
          padding: 32px;
          border-radius: 12px;
          position: relative;
        }

        .chart-icon {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 40px;
          height: 40px;
          opacity: 0.3;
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
          background: linear-gradient(to top, #2e7d32, #66bb6a);
          border-radius: 4px;
          min-height: 40px;
        }

        .chart-label h3 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #2e7d32;
          margin: 0 0 8px 0;
        }

        .chart-label p {
          font-size: 0.95rem;
          color: #555;
          margin: 0;
        }

        .journey-right {
          color: #333;
        }

        .benefits-title {
          font-size: 2rem;
          font-weight: 700;
          color: #0d2f32;
          margin-bottom: 16px;
          line-height: 1.3;
        }

        .benefits-subtitle {
          font-size: 1rem;
          color: #666;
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
          background: #0d2f32;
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
          color: #0d2f32;
          margin: 0 0 8px 0;
        }

        .benefit-content p {
          font-size: 0.95rem;
          color: #666;
          line-height: 1.6;
          margin: 0;
        }

        /* Educational Services Section */
        .educational-services {
          background: #f8f9fa;
          padding: 80px 40px;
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
          color: #0d2f32;
          margin-bottom: 20px;
        }

        .services-intro {
          font-size: 1rem;
          color: #666;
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
          background: #0d2f32;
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
          color: #0d2f32;
          margin: 0 0 8px 0;
        }

        .edu-benefit-item p {
          font-size: 0.95rem;
          color: #666;
          line-height: 1.6;
          margin: 0;
        }

        .services-conclusion {
          font-size: 0.95rem;
          color: #666;
          line-height: 1.6;
        }

        .services-image img {
          width: 100%;
          height: auto;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }

        /* Company History Section */
        .company-history {
          background: #ffffff;
          padding: 80px 40px;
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
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }

        .history-content h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #0d2f32;
          margin-bottom: 24px;
        }

        .history-content p {
          font-size: 1rem;
          color: #666;
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .history-quote {
          font-style: italic;
          color: #0d2f32;
          background: #f8f9fa;
          padding: 24px;
          border-radius: 8px;
          border-left: 4px solid #0d2f32;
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
        }
      `}</style>
    </section>
  );
};

export default About;
