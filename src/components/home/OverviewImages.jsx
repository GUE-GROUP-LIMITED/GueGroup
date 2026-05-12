import React from 'react';

const OverviewImages = () => (
  <div className="ov-collage">
    <div className="ov-img-wrap ov-img-wrap--top">
      <img src="/img/img (2).jpg" alt="Gue Group team collaboration" loading="lazy" />
    </div>
    <div className="ov-img-wrap ov-img-wrap--bottom">
      <img src="/img/img (3).jpg" alt="Gue Group operations" loading="lazy" />
    </div>

    {/* Stamp badge sits on the seam between the two images */}
    <div className="ov-stamp">
      <svg viewBox="0 0 100 100" className="ov-stamp__ring">
        <defs>
          <path id="ov-circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <text className="ov-stamp__text">
          <textPath href="#ov-circle">OPERATING COMPANIES • GUE GROUP • </textPath>
        </text>
      </svg>
      <span className="ov-stamp__num">7+</span>
    </div>
  </div>
);

export default OverviewImages;
