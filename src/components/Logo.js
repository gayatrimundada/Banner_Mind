import React from 'react';
import logoImage from '../assets/logo.svg';
import './Logo.css';

const Logo = ({ className = '' }) => {
  return (
    <div className={`logo-container ${className}`}>
      <img 
        src={logoImage} 
        alt="BannerMind Logo" 
        className="logo-image"
      />
    </div>
  );
};

export default Logo;

