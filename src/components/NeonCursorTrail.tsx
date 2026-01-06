import React from 'react';
import { useNeonCursorTrail } from '../hooks/useNeonCursorTrail';

const NeonCursorTrail: React.FC = () => {
  const points = useNeonCursorTrail();

  if (points.length === 0) {
    return null;
  }

  const pathData =
    "M" +
    points
      .map((point) => {
        return `${point.x} ${point.y}`;
      })
      .join(" L ");

  return (
    <svg className="trail-svg">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d={pathData} fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'url(#glow)' }}/>
    </svg>
  );
};

export default NeonCursorTrail;
