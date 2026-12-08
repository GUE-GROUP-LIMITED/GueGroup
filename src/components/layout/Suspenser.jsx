import { useEffect, useState } from 'react';
import '../../css/loader.css';

const Suspenser = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 400);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return (
    <div className="gg-loader" role="status" aria-label="Loading Gue Group">
      <div className="gg-loader__panels" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => (
          <span className="gg-loader__panel" key={index} style={{ '--panel-index': index }} />
        ))}
      </div>
    </div>
  );
}

export default Suspenser
