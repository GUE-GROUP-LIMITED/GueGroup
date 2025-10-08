import React from 'react'
import '../css/hero.css'
import img1 from '../../public/img/rocket-svgrepo-com.svg'
import img from '../../public/img/online-presentation_18804821.png'

const Hero = () => {
  return (
    <section className="hero">
        <div className="container ">
          <h1 className="$animate-on-scroll">Empowering businesses  <span>Welcome to GUE CYBER LIMITED</span></h1>
          <p className="$animate-on-scroll">
            Your comprehensive IT solutions partner. 
          </p>
          <p>From cybersecurity and
            software development to IT training and educational technology
            services. Empowering businesses and students across Wannue, Tarka.</p>
        
          <div className="hero-btn-container">
            <button> <a href="#">Get Started</a> </button> 
            <button className='hero-secondary-btn'>
                <a
                  href="#services"
                  className=" $animate-on-scroll"
                 >
            Discover Our Services
                </a>
          </button>
          </div>
        </div>
        <div className="$animate-on-scroll hero-cards-container">
            {/* <div className="card-img">
                img
                <img src={img1} alt="" />
            </div> */}
            <div className="$animate-on-scroll card-customers">
                <h1 className='text-white'>100+</h1>
                <p>Our Esteemed <br />
                Clients and <br />
                Partners</p>
            </div>
            <div className="$animate-on-scroll card-project ">
                <img src={img1} alt="" />
                <h1>10+</h1>
                <p>Total Projects 8%</p>
                <p>Progress in the last couple months</p>
            </div>
            <div className="$animate-on-scroll card-experience">
                
                <h1>6+</h1>
                <p>Years of <br />Dedicated <br />
                Service</p>
            </div>
            <div className="$animate-on-scroll card-solution">
                <img src={img} alt=""  />
                <p>IT support for Business <br />
                 Student Tech Support
                </p>
            </div>
        </div>
      </section>
  )
}

export default Hero
