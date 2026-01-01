import React, { useState, useEffect } from 'react';
import './ServicesPage.css';
import { FaCogs, FaArrowRight, FaGem, FaCheckCircle, FaTools } from 'react-icons/fa';
import { MdVerified, MdOutlineTimer } from 'react-icons/md';

import regular1 from "../assets/services/regularcarwash.png";
import regular2 from "../assets/gallery/engineperformance.png";
import regular3 from "../assets/gallery/wheelalignment.png";
import maintanace1 from "../assets/services/maintanace1.png";
import maintanace2 from "../assets/gallery/ceramiccoating.png";
import maintanace3 from "../assets/services/maintanace3.png";
import permium1 from "../assets/gallery/paintcorrection.png";
import premium2 from "../assets/gallery/inteiorsteam.png";
import premium3 from "../assets/services/premium3.png";

const ServicesPage = ({ onBookClick }) => {
    const [isOpen, setIsOpen] = useState(false);
  
    const handleBookingClick = () => {
      setIsOpen(false);
      onBookClick();
    };
  
  const [activeTab, setActiveTab] = useState('regular');
  const [imgIndex, setImgIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const serviceImages = {
    regular: [
      regular1,
      regular2,
      regular3
    ],
    maintenance: [
      maintanace1,
      maintanace2,
      maintanace3
    ],
    premium: [
      permium1,
      premium2,
      premium3
    ]
  };

  // Switch image every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeTab]);

  const handleTabChange = (tab) => {
    setAnimating(true);
    setTimeout(() => {
      setActiveTab(tab);
      setImgIndex(0);
      setAnimating(false);
    }, 400);
  };

  return (
    <div className="sp-clean-root">
      {/* 1. CINEMATIC HERO */}
      <section className="sp-hero-parallax">
        <div className="sp-hero-img-box">
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000" alt="Hero" className="sp-ken-burns" />
        </div>
        <div className="sp-hero-overlay"></div>
        <div className="sp-hero-text">
          <h1 className="sp-reveal-title">ELITE <span className="red-glow-text">WORKSHOP</span></h1>
          <p className="sp-fade-text">Where Master Craftsmanship Meets Next-Gen Technology.</p>
        </div>
      </section>

      {/* 2. TAB CONTROLS */}
      <div className="sp-tab-wrapper">
        <div className="sp-nav-pill">
          {['regular', 'maintenance', 'premium'].map((tab) => (
            <button 
              key={tab} 
              className={`sp-nav-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => handleTabChange(tab)}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* 3. DYNAMIC SLIDESHOW SECTION */}
      <section className={`sp-dynamic-view ${animating ? 'fade-out' : 'fade-in'}`}>
        <div className="sp-container">
          <div className="sp-main-grid">
            <div className="sp-details-col">
              <span className="sp-step-id">0{activeTab === 'regular' ? '1' : activeTab === 'maintenance' ? '2' : '3'}</span>
              <h2 className="sp-category-title">{activeTab.toUpperCase()} <span className="red-dot">.</span></h2>
              
              <div className="sp-icon-grid">
                <div className="sp-icon-item">
                  <MdVerified className="sp-main-icon" />
                  <div>
                    <h4>OEM Standards</h4>
                    <p>Factory-grade precision and genuine components.</p>
                  </div>
                </div>
                <div className="sp-icon-item">
                  <MdOutlineTimer className="sp-main-icon" />
                  <div>
                    <h4>Swift Turnaround</h4>
                    <p>Express service without compromising safety.</p>
                  </div>
                </div>
              </div>
              <button className="sp-primary-btn" onClick={handleBookingClick}>BOOK APPOINTMENT <FaArrowRight /></button>
            </div>

            <div className="sp-visual-col">
              <div className="sp-image-frame">
                <img 
                  src={serviceImages[activeTab][imgIndex]} 
                  alt="Service" 
                  className="sp-slideshow-img"
                  key={imgIndex} 
                />
                <div className="sp-floating-card">
                   <FaGem className="sp-gem-icon" />
                   <div>
                     <h5>5-Star Detailing</h5>
                     <p>Premium Polish</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERFORMANCE STATS */}
      <section className="sp-stats-strip">
        <div className="sp-stat-box">
          <h2>1500+</h2>
          <p>CARS RESTORED</p>
        </div>
        <div className="sp-v-divider"></div>
        <div className="sp-stat-box">
          <h2>100%</h2>
          <p>GENUINE PARTS</p>
        </div>
        <div className="sp-v-divider"></div>
        <div className="sp-stat-box">
          <h2>12H</h2>
          <p>EXPRESS SERVICE</p>
        </div>
      </section>

      {/* 5. WORKFLOW SECTION */}
      <section className="sp-process-timeline">
         <div className="sp-container">
            <div className="sp-process-header">
               <span className="red-sub">STEP BY STEP</span>
               <h2 className="blue-title">Our <span className="red-text">Service</span> Workflow</h2>
               <div className="header-underline"></div>
            </div>
            <div className="sp-timeline-grid">
               <div className="sp-timeline-card">
                  <div className="sp-timeline-icon"><FaCogs /></div>
                  <h4>01. Diagnostics</h4>
                  <p>Computerized scanning to pinpoint the exact issue.</p>
               </div>
               <div className="sp-timeline-card">
                  <div className="sp-timeline-icon"><FaTools /></div>
                  <h4>02. Precision Repair</h4>
                  <p>Expert hands restore your vehicle to factory specs.</p>
               </div>
               <div className="sp-timeline-card">
                  <div className="sp-timeline-icon"><FaCheckCircle /></div>
                  <h4>03. Quality Control</h4>
                  <p>Final 25-point inspection before delivery.</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default ServicesPage;