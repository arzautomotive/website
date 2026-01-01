import React from 'react';
import './Footer.css';
import logo from '../assets/Logo.jpg'; 
// Importing React Icons
import { 
  FaFacebookF, 
  FaInstagram, 
  FaTwitter, 
  FaYoutube, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt,
  FaPaperPlane 
} from 'react-icons/fa';
import { IoChevronForward } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="footer-premium">
      {/* Smooth Rounded Curve Top */}
      <div className="footer-curve">
        <svg 
          viewBox="0 0 1440 100" 
          preserveAspectRatio="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M0 100 C 360 0, 1080 0, 1440 100" 
            fill="#0F2861"
          />
        </svg>
      </div>

      <div className="footer-main-container">
        <div className="footer-grid">
          
          {/* Column 1: Brand Focus */}
          <div className="footer-brand">
            <img src={logo} alt="AR Automotive" className="footer-logo-img" />
            <p className="footer-tagline">
              Redefining automotive care with precision engineering and luxury detailing. 
              Your car deserves the <span className="red-glow-text">AR Treatment</span>.
            </p>
            <div className="social-pill">
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-nav-links">
            <h4 className="footer-heading">Company</h4>
            <div className="link-groups">
               <ul>
                 <li><a href="#home"><IoChevronForward className="nav-icon"/> Home</a></li>
                 <li><a href="#about"><IoChevronForward className="nav-icon"/> About</a></li>
                 <li><a href="#services"><IoChevronForward className="nav-icon"/> Services</a></li>
               </ul>
               <ul>
                 <li><a href="#pricing"><IoChevronForward className="nav-icon"/> Pricing</a></li>
                 <li><a href="#gallery"><IoChevronForward className="nav-icon"/> Gallery</a></li>
                 <li><a href="#contact"><IoChevronForward className="nav-icon"/> Contact</a></li>
               </ul>
            </div>
          </div>

          {/* Column 3: Newsletter */}
          <div className="footer-newsletter">
            <h4 className="footer-heading">Updates</h4>
            <p>Exclusive maintenance tips & offers.</p>
            <div className="newsletter-box">
              <input type="email" placeholder="Email Address" />
              <button className="join-btn">
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Contact Strip */}
        <div className="contact-strip">
          <div className="contact-item">
            <FaMapMarkerAlt className="contact-icon" /> 
            <span>100 ft road madhapur hyderabad</span>
          </div>
          <div className="contact-item">
            <FaPhoneAlt className="contact-icon" /> 
            <span>9542356767</span>
          </div>
          <div className="contact-item">
            <FaEnvelope className="contact-icon" /> 
            <span>arzautomotivellp@gmail.com</span>
          </div>
        </div>

        <div className="footer-legal">
          <p>&copy; 2025 AR AUTOMOTIVE CENTRE</p>
          <div className="legal-dots">
            <a href="#">Privacy</a>
            <span className="dot"></span>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;