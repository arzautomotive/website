import React from 'react';
import './AboutPage.css';
import { FaGears, FaChessKnight, FaAward } from 'react-icons/fa6';
import { GiTrophyCup, GiCheckMark } from 'react-icons/gi';
import { MdOutlinePrecisionManufacturing, MdVerified } from 'react-icons/md';
import worksopimage from "../assets/workshop.png";

const AboutPage = () => {
  return (
    <div className="ar-about-master">
      
      {/* 1. CINEMATIC SPLIT HERO */}
      <section className="ar-about-hero">
        <div className="ar-about-hero-inner">
          <div className="ar-about-hero-left">
            <div className="ar-about-hero-content">
              <span className="ar-about-tag">SINCE 2010</span>
              <h1 className="ar-about-main-title">ELITE <br/><span className="ar-about-red-glow">CRAFTSMANSHIP.</span></h1>
              <p>Beyond standard repair. We specialize in the forensic restoration of luxury machines and high-performance engines.</p>
              <div className="ar-about-hero-action">
                 <button className="ar-about-btn-primary">EXPLORE OUR LEGACY</button>
                 <div className="ar-about-exp-badge">
                    <span className="ar-about-exp-num">15+</span>
                    <span className="ar-about-exp-text">YEARS OF <br/>PRECISION</span>
                 </div>
              </div>
            </div>
          </div>
          <div className="ar-about-hero-right">
            <div className="ar-about-hero-img-container">
              {/* Image of a high-end garage workshop */}
              <img 
                src={worksopimage} 
                alt="Garage Workshop" 
                className="ar-about-zoom-img"
              />
              {/* Minimal Blue Overlay */}
              <div className="ar-about-blue-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ... rest of the component (Story, Pillars, Team) remains the same ... */}
      <section className="ar-about-story">
        <div className="ar-about-container">
          <div className="ar-about-story-wrapper">
            <div className="ar-about-story-visual">
               <img src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1200" alt="Workshop" className="ar-about-main-img" />
               <div className="ar-about-stat-card">
                  <MdVerified className="ar-about-stat-icon" />
                  <h4>Master <br/>Engineers</h4>
               </div>
            </div>
            <div className="ar-about-story-info">
               <h2 className="ar-about-sub-heading">THE <span className="ar-about-blue-text">AR</span> PHILOSOPHY</h2>
               <div className="ar-about-accent-line"></div>
               <p className="ar-about-lead-text">Every bolt tightened at AR Automotive is a testament to our obsession with mechanical perfection.</p>
               <p>We provide a sanctuary for luxury vehicles. Our workshop combines the soul of traditional craftsmanship with the precision of digital diagnostics.</p>
               <ul className="ar-about-feature-list">
                  <li><GiCheckMark className="ar-about-red-dot" /> <span>Digital Fault Analysis</span></li>
                  <li><GiCheckMark className="ar-about-red-dot" /> <span>OEM Certified Tooling</span></li>
                  <li><GiCheckMark className="ar-about-red-dot" /> <span>Climate-Controlled Detailing</span></li>
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE PILLARS (Industrial Dark) */}
      <section className="ar-about-pillars">
        <div className="ar-about-container">
          <div className="ar-about-pillars-grid">
            <div className="ar-about-pillar-card">
              <div className="ar-about-pillar-icon"><FaChessKnight /></div>
              <h3>Strategic Care</h3>
              <p>Predictive analytics to ensure your vehicle never sees a breakdown.</p>
              <div className="ar-about-pillar-hover"></div>
            </div>
            <div className="ar-about-pillar-card ar-about-pillar-active">
              <div className="ar-about-pillar-icon"><MdOutlinePrecisionManufacturing /></div>
              <h3>Precision Tech</h3>
              <p>State-of-the-art ECU remapping and specialized engine tuning.</p>
              <div className="ar-about-pillar-hover"></div>
            </div>
            <div className="ar-about-pillar-card">
              <div className="ar-about-pillar-icon"><GiTrophyCup /></div>
              <h3>Gold Standard</h3>
              <p>A rigorous 100-point inspection protocol for every single car.</p>
              <div className="ar-about-pillar-hover"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION (Gallery Style) */}
      <section className="ar-about-team">
         <div className="ar-about-container">
            <div className="ar-about-team-header">
               <h2 className="ar-about-sub-heading">THE <span className="ar-about-red-text">ELITE</span> SQUAD</h2>
               <p>The hands behind the world's finest automotive restorations.</p>
            </div>
            <div className="ar-about-team-grid">
               {[
                 {name: "Aryan Sharma", role: "CHIEF ENGINEER", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800"},
                 {name: "Vikram Singh", role: "MASTER DETAILER", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800"},
                 {name: "David Miller", role: "OPERATIONS HEAD", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800"}
               ].map((member, i) => (
                 <div className="ar-about-member" key={i}>
                    <div className="ar-about-member-img">
                       <img src={member.img} alt={member.name} />
                       <div className="ar-about-member-reveal">
                          <button>VIEW BIO</button>
                       </div>
                    </div>
                    <h4>{member.name}</h4>
                    <p>{member.role}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default AboutPage;