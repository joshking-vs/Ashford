import React from 'react';

const Logo = () => {
  return (
    <div className="d-flex align-items-center" style={{ userSelect: 'none' }}>
      <span 
        style={{ 
          color: '#38405F', 
          fontWeight: '900', // Ultra Bold like Showmax
          fontSize: '1.8rem', 
          letterSpacing: '-1.5px', // Tight spacing for that "Showmax" feel
          fontFamily: "'Montserrat', sans-serif",
          display: 'flex',
          alignItems: 'center'
        }}
      >
        ashford
        {/* Subtle dot or accent to give it that "Solutions" vibe */}
        <span style={{ color: '#7C0B2B', fontSize: '2.2rem', lineHeight: '0' }}>.</span>
      </span>
    </div>
  );
};

export default Logo;