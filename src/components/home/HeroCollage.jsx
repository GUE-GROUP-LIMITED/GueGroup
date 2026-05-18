import React from 'react';

/* Circular spinning text badge */
const SpinBadge = ({ text, center }) => (
  <div className="spin-badge">
    <svg viewBox="0 0 100 100" className="spin-badge__ring">
      <defs>
        <path id="circle-text" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
      </defs>
      <text className="spin-badge__text">
        <textPath href="#circle-text">{text}</textPath>
      </text>
    </svg>
    <span className="spin-badge__center">{center}</span>
  </div>
);

const HeroCollage = ({ 
  images = ['/img/img (1).jpg', '/img/staff.png', '/img/hero.png'],
  badgeText = "GUE GROUP LIMITED • MULTI-SECTOR • ",
  badgeCenter = "7+"
}) => (
  <div className="hero-collage-v2">
    {/* Top row: small left + tall right */}
    <div className="hc-top">
      <div className="hc-img hc-img--small">
        <img src={images[0]} alt="Gue Group visuals" loading="eager" />
      </div>
      <div className="hc-img hc-img--tall">
        <img src={images[1]} alt="Gue Group visuals" loading="eager" />
      </div>
    </div>

    {/* Bottom: wide image */}
    <div className="hc-img hc-img--wide">
      <img src={images[2]} alt="Gue Group visuals" loading="eager" />
      <SpinBadge text={badgeText} center={badgeCenter} />
    </div>
  </div>
);

export default HeroCollage;
