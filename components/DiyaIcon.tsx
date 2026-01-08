
import React from 'react';

export const DiyaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20 70 Q50 95 80 70 Q80 60 50 60 Q20 60 20 70" fill="#8B4513" />
    <path className="diya-flame" d="M45 55 Q50 30 55 55 Q50 60 45 55" />
    <circle cx="50" cy="45" r="5" fill="#FBBF24" opacity="0.6">
      <animate attributeName="r" values="5;8;5" dur="1s" repeatCount="indefinite" />
    </circle>
  </svg>
);
