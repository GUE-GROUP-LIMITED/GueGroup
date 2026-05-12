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

const HeroCollage = () => (
  <div className="hero-collage-v2">
    {/* Top row: small left + tall right */}
    <div className="hc-top">
      <div className="hc-img hc-img--small">
        <img src="/img/img (1).jpg" alt="Gue Group office" loading="eager" />
      </div>
      <div className="hc-img hc-img--tall">
        <img src="/img/staff.png" alt="Gue Group leadership" loading="eager" />
      </div>
    </div>

    {/* Bottom: wide image */}
    <div className="hc-img hc-img--wide">
      <img src="/img/hero.png" alt="Gue Group headquarters" loading="eager" />
      <SpinBadge
        text="GUE GROUP LIMITED • MULTI-SECTOR • "
        center="7+"
      />
    </div>
  </div>
);

export default HeroCollage;
