import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md';
  fullPage?: boolean;
  text?: string;
}

const LoadingSpinner: React.FC<SpinnerProps> = ({ size = 'md', fullPage = false, text }) => {
  if (fullPage) {
    return (
      <div className="loading-page">
        <div className={`spinner${size === 'sm' ? ' spinner-sm' : ''}`} />
        {text && <p className="loading-txt">{text}</p>}
      </div>
    );
  }
  return <div className={`spinner${size === 'sm' ? ' spinner-sm' : ''}`} />;
};

export default LoadingSpinner;
