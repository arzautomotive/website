import React from 'react';
import './Gallery.css';
import { FaExpandAlt, FaCamera } from 'react-icons/fa';


import img1 from "../assets/gallery/brakesystem.png";
import img2 from "../assets/gallery/paintcorrection.png";
import img3 from "../assets/gallery/ceramiccoating.png"
import img4 from "../assets/gallery/engineperformance.png"
import img5 from "../assets/gallery/inteiorsteam.png"
import img6 from "../assets/gallery/wheelalignment.png"

const Gallery = () => {
  const galleryImages = [
    { id: 1, src: img2, title: "Luxury Paint Correction", category: "Detailing" },
    { id: 2, src: img4, title: "Engine Performance Tuning", category: "Mechanical" },
    { id: 3, src: img3, title: "Ceramic Coating Finish", category: "Protection" },
    { id: 4, src: img1, title: "Brake System Overhaul", category: "Safety" },
    { id: 5, src: img5, title: "Interior Steam Sanitize", category: "Detailing" },
    { id: 6, src: img6, title: "Wheel Alignment Pro", category: "Alignment" }
  ];

  return (
    <section className="ar-gallery-root" id="gallery">
      {/* Dynamic Background Text */}
      <div className="ar-gallery-bg-text">WORKSHOP</div>

      <div className="ar-container">
        <div className="ar-gallery-header">
          <div className="ar-icon-badge"><FaCamera /></div>
          <h2 className="ar-gallery-title">OUR <span className="red-text">PORTFOLIO</span></h2>
          <p className="ar-gallery-subtitle">A visual showcase of automotive perfection and technical precision.</p>
          <div className="ar-title-bar"></div>
        </div>

        <div className="ar-masonry-grid">
          {galleryImages.map((img) => (
            <div className="ar-gallery-item" key={img.id}>
              <div className="ar-gallery-img-box">
                <img src={img.src} alt={img.title} />
                
                {/* Hover Overlay */}
                <div className="ar-img-overlay">
                  <div className="ar-overlay-content">
                    <span className="ar-cat-tag">{img.category}</span>
                    <h4>{img.title}</h4>
                    <div className="ar-expand-icon"><FaExpandAlt /></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="ar-gallery-footer">
          <button className="ar-view-btn">EXPLORE FULL ARCHIVE</button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;