import React, { useState } from 'react';
import './Nav.css';
import logo from '../assets/Logo.jpg';
import { Link } from 'react-router-dom';

const Nav = ({ onBookClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleBookingClick = () => {
    setIsOpen(false);
    onBookClick();
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/"><img src={logo} alt="AR Automotive Logo" /></Link>
        </div>

        <div className={`menu-icon ${isOpen ? "open" : ""}`} onClick={() => setIsOpen(!isOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        <ul className={`nav-links ${isOpen ? "active" : ""}`}>
          <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/services" onClick={() => setIsOpen(false)}>Services</Link></li>
          <li><Link to="/gallery" onClick={() => setIsOpen(false)}>Gallery</Link></li>
          <li><Link to="/about" onClick={() => setIsOpen(false)}>About</Link></li> 
          
          {/* Points to Home Page + Pricing Section */}
          <li>
            <Link to="/#pricing" onClick={() => setIsOpen(false)}>Pricing</Link>
          </li>   

          <li className="mobile-only-cta">
            <button className="cta-btn" onClick={handleBookingClick}>Book Service</button>
          </li>
        </ul>

        <div className="desktop-only-cta">
          <button className="cta-btn" onClick={handleBookingClick}>Book Service</button>
        </div>
      </div>
    </nav>
  );
};

export default Nav;