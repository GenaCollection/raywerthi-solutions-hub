import React from 'react';

const SLATS = 15;
const slats = Array.from({ length: SLATS });

/** Venetian blind drawn over its parent. Tilt follows the inherited `--open` (0 closed, 1 edge-on). */
const Blinds: React.FC = () => (
  <div aria-hidden className="blinds">
    {slats.map((_, i) => (
      <span key={i} className="blinds-row">
        <span className="blinds-slat" />
      </span>
    ))}
    <span className="blinds-cord left-[16%]" />
    <span className="blinds-cord right-[16%]" />
  </div>
);

export default Blinds;
