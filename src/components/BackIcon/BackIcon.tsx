import React from 'react';
import './BackIcon.css';

interface BackIconProps {
  onClick: () => void;
  className?: string;
}

const BackIcon: React.FC<BackIconProps> = ({ onClick, className }) => (
  <button onClick={onClick} className={`back-icon ${className}`} aria-label="Go Back">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  </button>
);

export default BackIcon;
