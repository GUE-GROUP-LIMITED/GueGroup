import '../../css/footer-wave.css';

/**
 * FooterWave — professional animated SVG wave divider.
 * Two overlapping sine-wave paths in the footer's dark colour,
 * animating in opposite directions for a smooth, living transition.
 * Double-path design with viewBox="0 0 2880 100" creates a seamless, infinite loop.
 */
const FooterWave = () => (
  <div className="footer-wave" aria-hidden="true">
    {/* Back wave — slower, lighter */}
    <svg
      className="footer-wave__svg footer-wave__svg--back"
      viewBox="0 0 2880 100"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="footer-wave__path"
        d="M0,50 C180,90 360,10 540,50 C720,90 900,10 1080,50 C1260,90 1380,30 1440,50 L1440,100 L0,100 Z"
      />
      <path
        className="footer-wave__path"
        d="M0,50 C180,90 360,10 540,50 C720,90 900,10 1080,50 C1260,90 1380,30 1440,50 L1440,100 L0,100 Z"
        transform="translate(1440, 0)"
      />
    </svg>

    {/* Front wave — faster, solid footer colour */}
    <svg
      className="footer-wave__svg footer-wave__svg--front"
      viewBox="0 0 2880 100"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="footer-wave__path"
        d="M0,60 C200,20 400,80 600,50 C800,20 1000,70 1200,45 C1320,28 1400,60 1440,60 L1440,100 L0,100 Z"
      />
      <path
        className="footer-wave__path"
        d="M0,60 C200,20 400,80 600,50 C800,20 1000,70 1200,45 C1320,28 1400,60 1440,60 L1440,100 L0,100 Z"
        transform="translate(1440, 0)"
      />
    </svg>
  </div>
);

export default FooterWave;
