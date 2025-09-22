import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <span className="footer-logo-icon">🎆</span>
            <span className="footer-logo-text">PattasuWala</span>
          </div>
          <p>Premium quality crackers for all your celebrations</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li><Link to="/categories/1">✨ Sparklers</Link></li>
            <li><Link to="/categories/2">🚀 Rockets</Link></li>
            <li><Link to="/categories/3">🌀 Ground Spinners</Link></li>
            <li><Link to="/categories/4">🏺 Flower Pots</Link></li>
            <li><Link to="/categories/5">💥 Bombs</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} PattasuWala. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;