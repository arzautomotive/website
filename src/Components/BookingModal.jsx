import React from 'react';
import './BookingModal.css';
import { FaTimes, FaCar, FaTools, FaUser, FaPhone } from 'react-icons/fa';

const BookingModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="ar-modal-overlay">
      <div className="ar-modal-content">
        <button className="ar-modal-close" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="ar-modal-header">
          <span className="ar-modal-badge">RESERVATION</span>
          <h2>BOOK YOUR <span className="red-text">SERVICE</span></h2>
          <p>Complete the form below and our experts will contact you shortly.</p>
        </div>

        <form className="ar-modal-form" onSubmit={(e) => e.preventDefault()}>
          <div className="ar-form-grid">
            {/* User Info */}
            <div className="ar-input-group">
              <label><FaUser /> Full Name</label>
              <input type="text" placeholder="Enter your name" required />
            </div>

            <div className="ar-input-group">
              <label><FaPhone /> Phone Number</label>
              <input type="tel" placeholder="Enter mobile number" required />
            </div>

            {/* Car Info */}
            <div className="ar-input-group">
              <label><FaCar /> Car Model & Year</label>
              <input type="text" placeholder="e.g. BMW M4 2023" required />
            </div>

            <div className="ar-input-group">
              <label><FaTools /> Service Type</label>
              <select required>
                <option value="">Select a Service</option>
                <option value="regular">Regular Care</option>
                <option value="maintenance">Mechanical Tune-up</option>
                <option value="premium">Elite Detailing</option>
              </select>
            </div>
          </div>

          <div className="ar-input-group full-width">
            <label>Additional Notes (Optional)</label>
            <textarea placeholder="Tell us about your car's condition..."></textarea>
          </div>

          <button type="submit" className="ar-modal-submit">
            CONFIRM REGISTRATION
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;