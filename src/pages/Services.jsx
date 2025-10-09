// Use public URL for this image (served from /img/...)
const img2 = '/img/img (2).jpg'
import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <main>
      <section className="services-overview py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="$animate-on-scroll">Our Services</h2>
          </div>
        </div>
      </section>
{/* Services Section */}
      <section className="services-analysis py-5" id="services">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="$animate-on-scroll">Our Comprehensive Services</h2>
            <p className="$animate-on-scroll">
              From cybersecurity solutions to educational technology, we provide
              a full range of IT services to meet your business and educational
              needs.
            </p>
            <p className="$animate-on-scroll text-lg">
              We combine years of experience with cutting-edge technology to
              deliver exceptional results for our clients.
            </p>
          </div>

          {/* Core Services: reflect requested categories */}
          <div className="row mb-5">
            <div className="col-md-6 mb-4">
              <div className="service-card bg-success text-white p-4 h-100 $animate-on-scroll">
                <h4>Industries and Education</h4>
                <p>
                  Through our subsidiary company Aliwe and Gyuve Ado Limited, we provide industry-focused technology services tailored for
                  enterprise verticals — manufacturing, logistics, energy and public sector solutions.
                </p>
                <p>
                  We also deliver educational technology and higher-education solutions: competency-based learning platforms, CBT support,
                  and training programs to uplift institutions and learners.
                </p>
                {/* Approach & Technologies relevant to Industries */}
                <h5>Approach</h5>
                <ul>
                  <li>Client-Focused Solutions: tailored to enterprise needs</li>
                  <li>Modern Technology: practical, maintainable platforms</li>
                </ul>
                <h5>Technologies</h5>
                <ul>
                  <li>Web Development: React, Node.js</li>
                  <li>Database Systems: MySQL, PostgreSQL</li>
                </ul>
                  <h5>Core Offerings</h5>
                  <ul>
                    <li>Educational Technology Centers — development and management of JAMB, NECO, and WAEC CBT centers</li>
                  </ul>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="service-card bg-info text-white p-4 h-100 $animate-on-scroll">
                <h4>Estates</h4>
                <p>
                  Through our company GUE REALTY LIMITED we provide estates and facilities technology services: security systems, site IT
                  infrastructure, monitoring and managed services for estates and properties.
                </p>
                <h5>Technologies</h5>
                <ul>
                  <li>Cloud Platforms: Azure, Google Cloud for managed estate services</li>
                  <li>Security & Monitoring: integrated CCTV, access control platforms</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="row mb-5">
            <div className="col-md-6 mb-4">
              <div className="service-card bg-success text-white p-4 h-100 $animate-on-scroll">
                 <h4>Engineering</h4>
                <p>
                  Through our company GUE Engineering Limited , we provide engineering solutions including systems design, infrastructure
                  build, automation and integrations to support scalable
                  operations.
                  
                </p>
                <h5>IT Training Programs</h5>
                <p>Professional IT training courses for individuals and
                  organizations. Build your technical skills with hands-on
                  learning from industry experts.
                </p>

                <h5>Database Solutions</h5>
                <p>Data management and database optimization services</p>

                    <h5>Technical Support</h5>
                    <p>Ongoing IT support and maintenance services</p>
            
                
                <ul className="mt-3">
                  <li>Computer Basics & Digital Literacy</li>
                  <li>
                    Programming & Software Development (C#, .NET, Python,
                    JavaScript)
                  </li>
                  <li>Web Development (ASP.NET, React, Angular)</li>
                  <li>Network Administration</li>
                  <li>Database Management (SQL Server, MySQL, MongoDB)</li>
                  <li>Cybersecurity Fundamentals</li>
                </ul>
                <h5>Core Offerings</h5>
                <ul>
                  <li>Software Development — custom applications and enterprise solutions</li>
                  <li>Web Design — modern, responsive websites and institutional portals</li>
                  <li>Intranet Development — secure internal networks and collaboration platforms</li>
                  <li>IT Training — professional courses and hands-on training programs</li>
                </ul>
                {/* Engineering: Approach & Technologies */}
                <h5>Approach</h5>
                <ul>
                  <li>Expert Team: certified engineers and hands-on practitioners</li>
                  <li>Modern Technology: automation-first, scalable design</li>
                </ul>
                <h5>Technologies</h5>
                <ul>
                  <li>Microsoft Stack: C#, .NET Core, ASP.NET</li>
                  <li>Web & Backend: React, Node.js, SQL Server</li>
                  <li>Database Systems: SQL Server, MongoDB</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="service-card bg-info text-white p-4 h-100 $animate-on-scroll">

                 <h4>Cybersecurity </h4>
                <p>
                  Through our subsidiary company GUE Cyber Limited, we provide comprehensive cybersecurity services: threat analysis,
                  incident response, penetration testing and ongoing monitoring
                  to protect your digital assets.
                 
                </p>
                <h5>CBT Centers Development</h5>
                <p> We are developing state-of-the-art Computer-Based Test centers
                  in Wannue for educational examinations</p>
                
                      <h5>Network Infrastructure</h5>
                      <p>Design and implementation of secure network systems</p>
            
             
                      <h5>Technical Support</h5>
                      <p>Ongoing IT support and maintenance services</p>
                <ul className="mt-3">
                  <li>
                    <strong>JAMB</strong> - Joint Admissions and Matriculation
                    Board
                  </li>
                  <li>
                    <strong>NECO</strong> - National Examinations Council
                  </li>
                  <li>
                    <strong>WAEC</strong> - West African Examinations Council
                  </li>
                </ul>
                <p className="mt-3">
                  Providing secure, reliable, and modern testing environments
                  for students.
                </p>

                {/* Cybersecurity: Approach & Technologies */}
                <h5>Approach</h5>
                <ul>
                  <li>Ongoing Support: managed monitoring and incident response</li>
                  <li>Client-Focused Solutions: tailored security for each client</li>
                </ul>
                <h5>Technologies</h5>
                <ul>
                  <li>Security Tools: advanced encryption, firewall & SIEM platforms</li>
                  <li>Cloud Platforms: AWS, Azure for resilient deployments</li>
                </ul>
                <h5>Core Offerings</h5>
                <ul>
                  <li>Cybersecurity Solutions — threat analysis, penetration testing, incident response, and managed monitoring</li>
                </ul>

              </div>
            </div>
          </div>

          <div className="text-center mt-5">
            <a
              href="#contact"
              className="btn btn-primary btn-lg $animate-on-scroll"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}

export default Services;
