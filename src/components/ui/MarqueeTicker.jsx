import React from 'react';
import { Asterisk } from 'lucide-react';
import './MarqueeTicker.css';

const ITEMS = [
  'Technology', 'Engineering', 'Mobility', 'Real Estate',
  'Manufacturing', 'Education', 'Smart Agriculture',
  'Technology', 'Engineering', 'Mobility', 'Real Estate',
  'Manufacturing', 'Education', 'Smart Agriculture',
];

const MarqueeTicker = () => (
  <div className="ticker" aria-hidden="true">
    <div className="ticker__track">
      {ITEMS.map((item, i) => (
        <React.Fragment key={i}>
          <span className="ticker__item">{item}</span>
          <span className="ticker__sep"><Asterisk size={16} strokeWidth={2} /></span>
        </React.Fragment>
      ))}
    </div>
  </div>
);

export default MarqueeTicker;
