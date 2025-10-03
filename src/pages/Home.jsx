import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <main>
      <header>
        <Navbar />
      </header>
      <section className="hero text-white text-center">
        <div className="container">
          <h1 className="$animate-on-scroll">Welcome to GUE CYBER LIMITED</h1>
          <p className="$animate-on-scroll">
            Your comprehensive IT solutions partner. From cybersecurity and
            software development to IT training and educational technology
            services. Empowering businesses and students across Wannue, Tarka.
          </p>
          <a
            href="#services"
            className="btn btn-light btn-lg $animate-on-scroll"
          >
            Discover Our Services
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="about py-5" id="about">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <h2 className="$animate-on-scroll">About GUE CYBER LIMITED</h2>
              <div className="about-content">
                <h4 className="$animate-on-scroll">Our Journey</h4>
                <p className="$animate-on-scroll">
                  GUE Cyber Limited began as an enterprise business under the
                  name <strong>GABBITO ICT WORLD</strong>, originally registered
                  on March 11, 2010, in Makurdi with Registration Number{" "}
                  <strong>RC - MK3593</strong>. The company initially focused on
                  offering comprehensive IT support and training services to
                  businesses and individuals in the region.
                </p>

                <p className="$animate-on-scroll">
                  As technology evolved and our expertise expanded, the company
                  transformed into <strong>Gabbito ICT Limited</strong>,
                  broadening our service offerings and establishing a stronger
                  presence in the technology sector.
                </p>

                <p className="$animate-on-scroll">
                  Today, we operate as <strong>GUE CYBER LIMITED</strong>,
                  officially registered on March 15, 2025, with Registration
                  Number <strong>RC - 8341363</strong>. Our evolution reflects
                  our commitment to staying at the forefront of technological
                  advancement and cybersecurity innovation.
                </p>

                <h4 className="$animate-on-scroll">What We Do</h4>
                <p className="$animate-on-scroll">
                  Our comprehensive range of services includes:
                </p>
                <ul className="$animate-on-scroll">
                  <li>
                    <strong>Software Development</strong> - Creating custom
                    solutions tailored to your business needs
                  </li>
                  <li>
                    <strong>Web Design</strong> - Building modern, responsive,
                    and user-friendly websites
                  </li>
                  <li>
                    <strong>Intranet Development</strong> - Developing secure
                    internal networks and communication systems
                  </li>
                  <li>
                    <strong>Cybersecurity Solutions</strong> - Protecting your
                    digital assets with cutting-edge security measures
                  </li>
                  <li>
                    <strong>IT Training</strong> - Comprehensive technology
                    training programs for individuals and organizations
                  </li>
                  <li>
                    <strong>Educational Technology Centers</strong> - Developing
                    and managing JAMB, NECO, and WAEC CBT (Computer-Based Test)
                    centers
                  </li>
                </ul>

                <h4 className="$animate-on-scroll">Educational Services</h4>
                <p className="$animate-on-scroll">
                  We are proud to be developing state-of-the-art{" "}
                  <strong>Computer-Based Test (CBT) centers</strong> in Wannue
                  for:
                </p>
                <ul className="$animate-on-scroll">
                  <li>
                    <strong>JAMB</strong> - Joint Admissions and Matriculation
                    Board examinations
                  </li>
                  <li>
                    <strong>NECO</strong> - National Examinations Council
                    assessments
                  </li>
                  <li>
                    <strong>WAEC</strong> - West African Examinations Council
                    tests
                  </li>
                </ul>
                <p className="$animate-on-scroll">
                  These centers will provide students with modern, reliable, and
                  secure testing environments, contributing to educational
                  excellence in our community.
                </p>

                <h4 className="$animate-on-scroll">Our Location</h4>
                <p className="$animate-on-scroll">
                  We are headquartered in <strong>Wannue, Tarka</strong>,
                  strategically positioned to serve clients across the region
                  while maintaining our commitment to excellence and innovation
                  in the technology sector.
                </p>

                <p className="text-center mt-4 $animate-on-scroll">
                  <em>
                    From humble beginnings to becoming a comprehensive
                    technology solutions provider, GUE CYBER LIMITED continues
                    to evolve, serving businesses, educational institutions, and
                    students with cutting-edge IT services and secure learning
                    environments.
                  </em>
                </p>
              </div>
            </div>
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
          </div>

          {/* Technology Services */}
          <div className="row mb-5">
            <div className="col-md-4 mb-4">
              <div className="service-card p-4 h-100 $animate-on-scroll">
                <h4>Software Development</h4>
                <p>
                  Custom software solutions tailored to your business
                  requirements, from web applications to enterprise systems.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="service-card p-4 h-100 $animate-on-scroll">
                <h4>Web Design & Development</h4>
                <p>
                  Modern, responsive websites that engage your audience and
                  drive business growth with cutting-edge design.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="service-card p-4 h-100 $animate-on-scroll">
                <h4>Cybersecurity Solutions</h4>
                <p>
                  Comprehensive security services including threat analysis,
                  forensics, and protection against cyber attacks.
                </p>
              </div>
            </div>
          </div>

          {/* Training & Education Services */}
          <div className="row mb-5">
            <div className="col-md-6 mb-4">
              <div className="service-card bg-success text-white p-4 h-100 $animate-on-scroll">
                <h4>IT Training Programs</h4>
                <p>
                  Professional IT training courses for individuals and
                  organizations. Build your technical skills with hands-on
                  learning from industry experts.
                </p>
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
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="service-card bg-info text-white p-4 h-100 $animate-on-scroll">
                <h4>CBT Centers Development</h4>
                <p>
                  We are developing state-of-the-art Computer-Based Test centers
                  in Wannue for educational examinations:
                </p>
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
              </div>
            </div>
          </div>

          {/* Additional Services */}
          <div className="row">
            <div className="col-12 text-center">
              <h4 className="$animate-on-scroll">
                Additional Technology Solutions
              </h4>
              <div className="row mt-4">
                <div className="col-md-3 col-sm-6 mb-4">
                  <div className="service-feature $animate-on-scroll">
                    <h5>Network Infrastructure</h5>
                    <p>Design and implementation of secure network systems</p>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6 mb-4">
                  <div className="service-feature $animate-on-scroll">
                    <h5>Database Solutions</h5>
                    <p>Data management and database optimization services</p>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6 mb-4">
                  <div className="service-feature $animate-on-scroll">
                    <h5>Technical Support</h5>
                    <p>Ongoing IT support and maintenance services</p>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6 mb-4">
                  <div className="service-feature $animate-on-scroll">
                    <h5>Digital Transformation</h5>
                    <p>
                      Helping businesses modernize their technology
                      infrastructure
                    </p>
                  </div>
                </div>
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

      {/* Why Choose Us Section */}
      <section className="core-features-technologies py-5 bg-gray-100">
        <div className="container mx-auto">
          <div className="text-center mb-5">
            <h2 className="$animate-on-scroll text-2xl font-bold">
              Why Choose GUE CYBER LIMITED?
            </h2>
            <p className="$animate-on-scroll text-lg">
              We combine years of experience with cutting-edge technology to
              deliver exceptional results for our clients.
            </p>
          </div>

          <div className="row flex flex-wrap">
            {/* Approach */}
            <div className="col-md-6 mb-4 w-full md:w-1/2">
              <div className="$animate-on-scroll">
                <h4 className="text-blue-700 font-semibold">Our Approach</h4>
                <ul className="list-none p-0">
                  <li className="relative pl-8 py-2">
                    <span className="absolute left-0 top-2 w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ✓
                    </span>
                    <strong>Client-Focused Solutions:</strong> Tailored services
                    to meet your specific needs
                  </li>
                  <li className="relative pl-8 py-2">
                    <span className="absolute left-0 top-2 w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ✓
                    </span>
                    <strong>Expert Team:</strong> Certified professionals with
                    extensive industry experience
                  </li>
                  <li className="relative pl-8 py-2">
                    <span className="absolute left-0 top-2 w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ✓
                    </span>
                    <strong>Modern Technology:</strong> Latest tools and
                    methodologies for optimal results
                  </li>
                  <li className="relative pl-8 py-2">
                    <span className="absolute left-0 top-2 w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ✓
                    </span>
                    <strong>Ongoing Support:</strong> Continuous maintenance and
                    technical assistance
                  </li>
                </ul>
              </div>
            </div>

            {/* Technologies */}
            <div className="col-md-6 mb-4 w-full md:w-1/2">
              <div className="$animate-on-scroll">
                <h4 className="text-blue-700 font-semibold">
                  Technologies We Use
                </h4>
                <ul className="list-none p-0">
                  <li className="relative pl-8 py-2">
                    <span className="absolute left-0 top-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ⚡
                    </span>
                    <strong>Web Development:</strong> React, Angular, Node.js,
                    PHP, Python
                  </li>
                  <li className="relative pl-8 py-2">
                    <span className="absolute left-0 top-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ⚡
                    </span>
                    <strong>Microsoft Stack:</strong> C#, .NET Core, ASP.NET,
                    Entity Framework
                  </li>
                  <li className="relative pl-8 py-2">
                    <span className="absolute left-0 top-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ⚡
                    </span>
                    <strong>Database Systems:</strong> MySQL, PostgreSQL,
                    MongoDB, SQL Server
                  </li>
                  <li className="relative pl-8 py-2">
                    <span className="absolute left-0 top-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ⚡
                    </span>
                    <strong>Security Tools:</strong> Advanced encryption,
                    firewall management, threat detection
                  </li>
                  <li className="relative pl-8 py-2">
                    <span className="absolute left-0 top-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ⚡
                    </span>
                    <strong>Cloud Platforms:</strong> AWS, Azure, Google Cloud,
                    Digital Ocean
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact py-5" id="contact">
        <div className="container">
          <h2 className="$animate-on-scroll">Contact Us</h2>
          <p className="$animate-on-scroll">
            If you have any questions or want to learn more, feel free to
            contact us:
          </p>
          <form
            action="https://formspree.io/f/manyjvbb"
            method="POST"
            className="contact-form $animate-on-scroll"
          >
            {/* Full Name Field */}
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="Your Full Name"
                required
              />
            </div>

            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="Your Email Address"
                required
              />
            </div>

            {/* Message Field */}
            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                className="form-control"
                rows="4"
                placeholder="Type your message here"
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button type="submit" className="btn btn-primary btn-lg">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Home;
