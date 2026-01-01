import {React , useState }from 'react';

import { useNavigate } from 'react-router-dom';
import './Home.css';
import workshopImg from '../assets/workshop-interior.jpg'

import { GiAutoRepair, GiCarSeat, GiSpray, GiCarWheel } from "react-icons/gi";
import { FaGoogle, FaStar, FaQuoteLeft ,FaCogs,FaUserCog ,FaTools ,FaHandHoldingUsd ,FaShippingFast ,FaShieldAlt ,FaSmileBeam , FaLongArrowAltRight ,FaArrowRight ,FaRupeeSign, FaCheckCircle, FaTimesCircle, FaCrown } from "react-icons/fa";
import { MdOutlineSecurity } from "react-icons/md";
import { IoSpeedometerOutline, IoBuildOutline, IoShieldCheckmarkOutline } from "react-icons/io5";
const Home = ({ onBookClick }) => {

  const navigate = useNavigate();

const [isOpen, setIsOpen] = useState(false);
  const handleBookingClick = () => {
    setIsOpen(false);
    onBookClick();
  };
  return (
    <div className="homepage">
     <section className="hero-section" id="home">
  {/* Animated Background */}
  <div className="hero-bg-wrapper">
    <div className="hero-bg-image"></div>
  </div>
  
  {/* Modern Overlay - Darker on edges to let image breathe in the center */}
  <div className="hero-overlay-v2"></div>
  
  <div className="hero-content">
    <div className="hero-badge animate-reveal-top">
      <span className="red-line"></span>
      <p className="hero-quote">DRIVEN BY PERFECTION</p>
      <span className="red-line"></span>
    </div>
    
    <h1 className="hero-title">
      <div className="text-mask">
        <span className="title-block animate-slide-reveal">COMPLETE <span className="highlight">CAR CARE</span></span>
      </div>
      <div className="text-mask">
        <span className="title-block animate-slide-reveal-delay">& REPAIR SERVICES</span>
      </div>
    </h1>
    
    <div className="hero-glass-card animate-fade-in-up">
      <p className="hero-subtext">
        Expert Engine Tuning <span className="dot-sep">•</span> Premium Interior Detailing <span className="dot-sep">•</span> Professional Foam Wash
      </p>
      <div className="hero-btns">
        <button className="btn-primary-glow" onClick={handleBookingClick}>Book Appointment</button>
        <button className="btn-secondary-outline">Call Now</button>
      </div>
    </div>
  </div>

  {/* Scroll Indicator */}
  <div className="scroll-wrapper">
      <p>SCROLL</p>
      <div className="mouse">
        <div className="wheel"></div>
      </div>
  </div>
</section>


      {/* CORE SERVICES SECTION */}
<section className="services-industrial" id="services">
      {/* Background Geometric Grid */}
      <div className="grid-overlay"></div>

      <div className="container">
        <div className="header-stack">
          <h2 className="glitch-title" data-text="CORE SERVICES">
            CORE <span className="red-accent">SERVICES</span>
          </h2>
          <div className="accent-bar-wrapper">
            <div className="accent-bar-long"></div>
            <div className="accent-bar-short"></div>
          </div>
        </div>

        <div className="industrial-grid">
          {/* Service 01 */}
          <div className="ind-card">
            <div className="card-top">
              <span className="card-number">01</span>
              <IoSpeedometerOutline className="ind-icon" />
            </div>
            <h3>Regular Services</h3>
            <ul className="ind-list">
              <li>Exterior wash</li>
              <li>Interior vacuuming</li>
              <li>Tyre cleaning & polishing</li>
              <li>Dashboard detailing</li>
            </ul>
            <div className="card-border-glow"></div>
          </div>

          {/* Service 02 - Featured */}
          <div className="ind-card featured-ind">
            <div className="card-top">
              <span className="card-number red-num">02</span>
              <IoBuildOutline className="ind-icon red-icon" />
            </div>
            <h3>Maintenance</h3>
            <ul className="ind-list">
              <li>Engine oil top-up</li>
              <li>Battery check</li>
              <li>Brake inspection</li>
              <li>Coolant & fluid top-up</li>
            </ul>
            <div className="card-border-glow red-glow"></div>
          </div>

          {/* Service 03 */}
          <div className="ind-card">
            <div className="card-top">
              <span className="card-number">03</span>
              <IoShieldCheckmarkOutline className="ind-icon" />
            </div>
            <h3>Premium Services</h3>
            <ul className="ind-list">
              <li>Interior deep cleaning</li>
              <li>Foam wash</li>
              <li>AC disinfection</li>
              <li>Headlight restoration</li>
            </ul>
            <div className="card-border-glow"></div>
          </div>
        </div>

        {/* Doorstep Highlight - Minimal & Sharp */}
        <div className="doorstep-industrial">
            <div className="doorstep-content">
                <div className="doorstep-tag">PRO CARE</div>
                <h4>Doorstep Car Services</h4>
                <p>Advanced workshop precision, delivered to your location.</p>
            </div>
            <button className="industrial-btn" onClick={handleBookingClick}>Book Now</button>
        </div>
      </div>
    </section>

    <section className="about-section" id="about">
      <div className="about-container">
        
        {/* Left Side: Image with Decorative Frames */}
        <div className="about-image-wrapper">
          <div className="image-border-top"></div>
          <img 
            src={workshopImg} 
            alt="Modern Car Workshop" 
            className="main-about-img"
          />
          <div className="experience-badge">
            <span className="exp-years">15+</span>
            <span className="exp-text">Years of Excellence</span>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="about-content">
          <p className="about-tag">WHO WE ARE</p>
          <h2 className="about-title">Providing World-Class <span className="blue-accent">Automotive Solutions</span></h2>
          <div className="about-divider"></div>
          
          <p className="about-description">
            At <strong>AR Automotive</strong>, we combine traditional craftsmanship with modern technology. 
            Our workshop is equipped with the latest diagnostic tools to ensure your vehicle 
            receives the highest standard of care. Whether it’s a luxury sedan or a daily 
            commuter, we treat every car with precision and passion.
          </p>

          <div className="about-features-grid">
            <div className="feature-item">
              <span className="feature-icon">🛠️</span>
              <div>
                <h4>Certified Mechanics</h4>
                <p>Expert hands for complex engine repairs.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">⚙️</span>
              <div>
                <h4>Modern Equipment</h4>
                <p>Advanced diagnostic and washing tools.</p>
              </div>
            </div>
          </div>

          <button className="know-more-btn" onClick={() => navigate('/about')}>Know More About Us</button>
        </div>

      </div>
    </section>















<section className="ar-detailed-wrap">
      <div className="ar-scan-lines"></div>

      <div className="ar-container">
        <div className="ar-header-group">
          <div className="ar-badge-glow">PREMIUM CARE</div>
          <h2 className="ar-main-title">
            ELITE <span className="ar-red-glow">AUTO</span> SOLUTIONS
          </h2>
          <div className="ar-divider-center"></div>
        </div>

        {/* Updated Grid for 4 columns */}
        <div className="ar-service-matrix-4col">
          
          {/* Card 1 */}
          <div className="ar-matrix-card">
            <div className="ar-card-top">
              <FaCogs className="ar-matrix-icon" />
              <div className="ar-card-id">01</div>
            </div>
            <div className="ar-card-body">
              <h3>Engine Repair</h3>
              <p className="ar-tag">DIAGNOSTICS</p>
              <ul className="ar-service-points">
                <li><FaCheckCircle className="ar-check" /> Oil Change</li>
                <li><FaCheckCircle className="ar-check" /> Diagnostics</li>
                <li><FaCheckCircle className="ar-check" /> Brakes</li>
              </ul>
            </div>
            <a href="/services" className="ar-details-btn">
              FULL DETAILS <FaArrowRight />
            </a>
          </div>

          {/* Card 2 */}
          <div className="ar-matrix-card ar-featured-card">
            <div className="ar-card-top">
              <GiCarSeat className="ar-matrix-icon ar-red-icon" />
              <div className="ar-card-id">02</div>
            </div>
            <div className="ar-card-body">
              <h3>Interior Detail</h3>
              <p className="ar-tag">DEEP CLEAN</p>
              <ul className="ar-service-points">
                <li><FaCheckCircle className="ar-check" /> Shampoo</li>
                <li><FaCheckCircle className="ar-check" /> Sanitization</li>
                <li><FaCheckCircle className="ar-check" /> AC Clean</li>
              </ul>
            </div>
            <a href="/services" className="ar-details-btn">
              FULL DETAILS <FaArrowRight />
            </a>
          </div>

          {/* Card 3 */}
          <div className="ar-matrix-card">
            <div className="ar-card-top">
              <GiSpray className="ar-matrix-icon" />
              <div className="ar-card-id">03</div>
            </div>
            <div className="ar-card-body">
              <h3>Exterior Pro</h3>
              <p className="ar-tag">RESTORATION</p>
              <ul className="ar-service-points">
                <li><FaCheckCircle className="ar-check" /> Ceramic Coasts</li>
                <li><FaCheckCircle className="ar-check" /> Scratch Fix</li>
                <li><FaCheckCircle className="ar-check" /> Buffing</li>
              </ul>
            </div>
            <a href="/services" className="ar-details-btn">
              FULL DETAILS <FaArrowRight />
            </a>
          </div>

          {/* Card 4 */}
          <div className="ar-matrix-card">
            <div className="ar-card-top">
              <GiCarWheel className="ar-matrix-icon" />
              <div className="ar-card-id">04</div>
            </div>
            <div className="ar-card-body">
              <h3>Wheel Care</h3>
              <p className="ar-tag">ALIGNMENT</p>
              <ul className="ar-service-points">
                <li><FaCheckCircle className="ar-check" /> 3D Alignment</li>
                <li><FaCheckCircle className="ar-check" /> Balancing</li>
                <li><FaCheckCircle className="ar-check" /> Tyre Polish</li>
              </ul>
            </div>
            <a href="/services" className="ar-details-btn">
              FULL DETAILS <FaArrowRight />
            </a>
          </div>

        </div>

        <div className="ar-cta-center">
            <button className="ar-magnetic-btn" onClick={() => navigate('/services')}>
              EXPLORE ALL SERVICES <FaLongArrowAltRight className="ar-arrow" />
            </button>
        </div>
      </div>
    </section>









<section className="ar-why-section" id="why-choose">
      {/* Background Motion Decor */}
      <div className="ar-motion-blur"></div>
      
      <div className="ar-container">
        <div className="ar-why-header animate-on-scroll">
          <span className="ar-badge">THE AR ADVANTAGE</span>
          <h2 className="ar-why-title">Why Trust <span className="ar-red-text">AR Automotive?</span></h2>
          <div className="ar-line-anim"></div>
        </div>

        <div className="ar-why-grid">
          {/* 1. Experienced Mechanics */}
          <div className="ar-why-card">
            <div className="ar-card-glow"></div>
            <div className="ar-icon-wrap">
              <FaUserCog className="ar-icon" />
            </div>
            <h4>Experienced Mechanics</h4>
            <p>Certified experts with decades of precision hands-on experience.</p>
          </div>

          {/* 2. Genuine Spare Parts */}
          <div className="ar-why-card">
            <div className="ar-card-glow"></div>
            <div className="ar-icon-wrap">
              <FaTools className="ar-icon" />
            </div>
            <h4>Genuine Spare Parts</h4>
            <p>100% authentic OEM parts ensuring your car's factory-grade longevity.</p>
          </div>

          {/* 3. Affordable Pricing */}
          <div className="ar-why-card">
            <div className="ar-card-glow"></div>
            <div className="ar-icon-wrap">
              <FaHandHoldingUsd className="ar-icon" />
            </div>
            <h4>Affordable Pricing</h4>
            <p>Premium service delivery at transparent, competitive market rates.</p>
          </div>

          {/* 4. Fast Service */}
          <div className="ar-why-card">
            <div className="ar-card-glow"></div>
            <div className="ar-icon-wrap">
              <FaShippingFast className="ar-icon" />
            </div>
            <h4>Fast Service</h4>
            <p>Quick turnaround times with zero compromise on safety or quality.</p>
          </div>

          {/* 5. Warranty on Work */}
          <div className="ar-why-card">
            <div className="ar-card-glow"></div>
            <div className="ar-icon-wrap">
              <FaShieldAlt className="ar-icon" />
            </div>
            <h4>Warranty on Work</h4>
            <p>We stand behind our repairs with a rock-solid service warranty.</p>
          </div>

          {/* 6. Customer Satisfaction */}
          <div className="ar-why-card">
            <div className="ar-card-glow"></div>
            <div className="ar-icon-wrap">
              <FaSmileBeam className="ar-icon" />
            </div>
            <h4>Customer Satisfaction</h4>
            <p>Join 5000+ happy car owners who trust our craftsmanship daily.</p>
          </div>
        </div>

        {/* Dynamic Trust Stats */}
        <div className="ar-trust-bar">
          <div className="ar-stat">
            <h3 className="ar-counter">5000+</h3>
            <p>CARS REPAIRED</p>
          </div>
          <div className="ar-v-line"></div>
          <div className="ar-stat">
            <h3 className="ar-counter">100%</h3>
            <p>QUALITY PARTS</p>
          </div>
          <div className="ar-v-line"></div>
          <div className="ar-stat">
            <h3 className="ar-counter">24/7</h3>
            <p>ACTIVE SUPPORT</p>
          </div>
        </div>
      </div>
    </section>






<section className="ar-pricing-premium" id="pricing">
      {/* Background Animated Elements */}
      <div className="ar-pricing-bg-decor">
        <div className="ar-glow-blob"></div>
      </div>

      <div className="ar-container">
        <div className="ar-header-group">
          <p className="ar-pricing-tag">TRANSPARENT PRICING</p>
          <h2 className="ar-pricing-title">SERVICE <span className="ar-red-text">PACKAGES</span></h2>
          <div className="ar-divider-glow"></div>
        </div>

        <div className="ar-pricing-grid">
          
          {/* 1. Basic Service */}
          <div className="ar-price-card">
            <div className="ar-price-header">
              <h3>Basic Service</h3>
              <div className="ar-amount">
                <FaRupeeSign className="ar-inr" />
                <span className="ar-value">1,999</span>
              </div>
            </div>
            <ul className="ar-features-list">
              <li><FaCheckCircle className="ar-check" /> Exterior Foam Wash</li>
              <li><FaCheckCircle className="ar-check" /> Interior Vacuuming</li>
              <li><FaCheckCircle className="ar-check" /> Tyre Polishing</li>
              <li><FaCheckCircle className="ar-check" /> Dashboard Detailing</li>
              <li className="ar-disabled"><FaTimesCircle className="ar-cross" /> Engine Oil Top-up</li>
              <li className="ar-disabled"><FaTimesCircle className="ar-cross" /> AC Disinfection</li>
            </ul>
            <button className="ar-price-btn-outline" onClick={handleBookingClick}>Book Now</button>
          </div>

          {/* 2. Premium Service (Featured) */}
          <div className="ar-price-card ar-popular-card">
            <div className="ar-popular-ribbon"><FaCrown /> BEST VALUE</div>
            <div className="ar-price-header">
              <h3>Premium Service</h3>
              <div className="ar-amount">
                <FaRupeeSign className="ar-inr red" />
                <span className="ar-value">4,499</span>
              </div>
            </div>
            <ul className="ar-features-list">
              <li><FaCheckCircle className="ar-check red" /> All Basic Services</li>
              <li><FaCheckCircle className="ar-check red" /> Engine Oil Top-up</li>
              <li><FaCheckCircle className="ar-check red" /> Battery Health Check</li>
              <li><FaCheckCircle className="ar-check red" /> Brake Inspection</li>
              <li><FaCheckCircle className="ar-check red" /> Coolant Fluid Top-up</li>
              <li className="ar-disabled"><FaTimesCircle className="ar-cross" /> Full Body Waxing</li>
            </ul>
            <button className="ar-price-btn-solid" onClick={handleBookingClick}>Book Now</button>
          </div>

          {/* 3. Full Car Care */}
          <div className="ar-price-card">
            <div className="ar-price-header">
              <h3>Full Car Care</h3>
              <div className="ar-amount">
                <FaRupeeSign className="ar-inr" />
                <span className="ar-value">8,999</span>
              </div>
            </div>
            <ul className="ar-features-list">
              <li><FaCheckCircle className="ar-check" /> All Premium Services</li>
              <li><FaCheckCircle className="ar-check" /> Interior Deep Cleaning</li>
              <li><FaCheckCircle className="ar-check" /> Headlight Restoration</li>
              <li><FaCheckCircle className="ar-check" /> AC Disinfection</li>
              <li><FaCheckCircle className="ar-check" /> Full Body Waxing</li>
              <li><FaCheckCircle className="ar-check" /> Priority Service</li>
            </ul>
            <button className="ar-price-btn-outline" onClick={handleBookingClick}>Book Now</button>
          </div>

        </div>
      </div>
    </section>






<section className="ar-reviews-wrap" id="reviews">
      {/* Cinematic Background Elements */}
      <div className="ar-reviews-bg">
        <div className="ar-glow-line"></div>
      </div>

      <div className="ar-container">
        <div className="ar-reviews-header">
          <div className="ar-google-chip animate-float">
            <FaGoogle className="ar-g-icon" />
            <div className="ar-chip-text">
              <span className="ar-rating-num">4.9/5.0</span>
              <div className="ar-mini-stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
            </div>
          </div>
          <h2 className="ar-section-title">VOICES OF <span className="ar-red-glow">TRUST</span></h2>
          <div className="ar-title-underline"></div>
        </div>

        <div className="ar-reviews-grid">
          {/* Card 1 */}
          <div className="ar-review-card">
            <div className="ar-quote-box"><FaQuoteLeft /></div>
            <div className="ar-stars-row">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <p className="ar-feedback">
              "The most professional car care I've experienced. The foam wash is world-class, 
              and the staff treats your vehicle with incredible respect. My BMW looks showroom ready."
            </p>
            <div className="ar-user-profile">
              <div className="ar-avatar">AS</div>
              <div className="ar-user-meta">
                <h4>Arjun Sharma <FaCheckCircle className="ar-verified" /></h4>
                <span>BMW M4 COMPETITION</span>
              </div>
            </div>
          </div>

          {/* Card 2 - Featured */}
          <div className="ar-review-card ar-review-featured">
            <div className="ar-popular-tag">HIGHLY RECOMMENDED</div>
            <div className="ar-quote-box"><FaQuoteLeft /></div>
            <div className="ar-stars-row">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <p className="ar-feedback">
              "AR Automotive fixed an engine vibration that two other garages couldn't diagnose. 
              The mechanics are truly certified experts. Highly impressed with their transparency."
            </p>
            <div className="ar-user-profile">
              <div className="ar-avatar ar-red-avatar">PG</div>
              <div className="ar-user-meta">
                <h4>Priya Gupta <FaCheckCircle className="ar-verified" /></h4>
                <span>AUDI A6 QUATTRO</span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="ar-review-card">
            <div className="ar-quote-box"><FaQuoteLeft /></div>
            <div className="ar-stars-row">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <p className="ar-feedback">
              "The doorstep service is a total game changer for busy professionals. They 
              detailed my interior right in my office parking lot. Absolutely flawless execution!"
            </p>
            <div className="ar-user-profile">
              <div className="ar-avatar">RK</div>
              <div className="ar-user-meta">
                <h4>Rajesh Kumar <FaCheckCircle className="ar-verified" /></h4>
                <span>MERCEDES GLE 450</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

export default Home;