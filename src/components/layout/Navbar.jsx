import React, { useState } from "react";
import "../../css/nav.css";
import { Link } from "react-router-dom";
// import { useStateContext } from "../../state/Statecontext";

const Navbar = (props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // const { user } = useStateContext();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    // <nav
    //   className={`navbar fixed-top navbar slideIn custom-navbar px-0 pt-0 ${
    //     !props.hasBg ? "bg-light" : "text-light dd"
    //   } shadow-sm`}
    // >
    //   {hasPop && (
    //     <nav
    //       className="navbar text-light custom-navmenu themebg pt-0 growIn w-100 small"
    //       onClick={() => setHasPop((prev) => !prev)}
    //     >
    //       <div className="container py-4 ">
    //         <div className="col-lg-4 mb-3 mb-md-0 ">
    //           From cybersecurity and software development to IT training and
    //           educational technology services. Empowering businesses and
    //           students across Wannue, Tarka.
    //         </div>
    //         <div className="ms-auto me-auto me-md-2">
    //           <Link
    //             to={"/search"}
    //             className="me-1 mb-1 mb-md-0 subnav-btn rounded btn"
    //             onClick={() => window.scroll({ top: 0 })}
    //           >
    //             Search for Housing & Land
    //           </Link>
    //           <Link
    //             to={"/about-us"}
    //             className="me-1 mb-1 mb-md-0 subnav-btn rounded btn"
    //           >
    //             About Us
    //           </Link>
    //           <Link
    //             to={"/contact-us"}
    //             className="me-1 mb-1 mb-md-0 subnav-btn rounded btn"
    //           >
    //             Contact
    //           </Link>
    //           <Link
    //             to={user?.email ? "/auth/user-profile" : "/auth/login"}
    //             className={`me-1 mb-1 mb-md-0 subnav-btn rounded btn`}
    //           >
    //             {user?.email ? "Profile" : "Login"}
    //           </Link>
    //         </div>
    //       </div>
    //     </nav>
    //   )}
    //   <div className="container pt-2">
    //     <a
    //       className="navbar-brand ps-2 d-flex align-items-center"
    //       href="index.html"
    //     >
    //       <img
    //         src="img/logo.png"
    //         alt="GUE CYBER LIMITED Logo "
    //         className="me-2 h-[30px] md:h-[40px]"
    //       />
    //       <span className="fs-4 fs-md-2 font-semibold ">GUE CYBER LIMITED</span>
    //     </a>
    //     <div
    //       className="d-none d-lg-flex navbar-nav ms-auto flex-row"
    //       id="navbarNav"
    //     >
    //       <div className="nav-item">
    //         <a className="nav-link" href="/">
    //           Home
    //         </a>
    //       </div>
    //       <div className="nav-item">
    //         <a className="nav-link" href="#about">
    //           About Us
    //         </a>
    //       </div>
    //       <div className="nav-item">
    //         <a className="nav-link" href="#services">
    //           Services
    //         </a>
    //       </div>
    //       <div className="nav-item">
    //         <a className="nav-link" href="#contact">
    //           Contact
    //         </a>
    //       </div>
    //     </div>
    //     <a
    //       className={`burger me-2 ${hasPop && "active"} ${
    //         props?.hasBg && "text-light"
    //       } d-lg-none`}
    //       data-bs-toggle="collapse"
    //       data-bs-target="#main-navbar"
    //       onClick={() => {
    //         setHasPop((prev) => !prev);
    //       }}
    //     >
    //       <span></span>
    //     </a>
    //   </div>
    // </nav>
    <nav>
      <div className="nav-container">
        <a href="index.html" className="brand">
          <img src="img/logo.png" alt="GUE CYBER LIMITED Logo" />
          <span className="font-semibold">GUE CYBER LIMITED</span>
        </a>

        {/* Desktop Navigation */}
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-item" onClick={closeMenu}>
            <span className="nav-text">Home</span>
          </Link>
          <Link to="/about" className="nav-item" onClick={closeMenu}>
            <span className="nav-text">About Us</span>
          </Link>
          <Link to="/services" className="nav-item" onClick={closeMenu}>
            <span className="nav-text">Services</span>
          </Link>
          <Link to="/contact" className="nav-item" onClick={closeMenu}>
            <span className="nav-text">Contact</span>
          </Link>
          <button className="nav-btn mobile-signup">Sign Up</button>
        </div>

        {/* Desktop Sign Up Button */}
        <button className="nav-btn desktop-signup">Sign Up</button>

        {/* Mobile Menu Toggle */}
        <button 
          className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
