import React, { useState, useEffect } from 'react'; // Added useEffect
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Nav from './Components/Nav';
import Home from './Components/Home';
import ServicesPage from './Components/ServicesPage';
import Gallery from './Components/Gallery';
import AboutPage from './Components/AboutPage';
import Footer from './Components/Footer';
import BookingModal from './Components/BookingModal';
import './App.css';

// Separate component to handle scroll logic inside the Router context
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // 1. If there's no hash (e.g., just /services), scroll to the very top
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      // 2. If there's a hash (e.g., #pricing), wait for render and scroll
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150); // Small delay allows the Home component to mount first
    }
  }, [pathname, hash]);

  return null; // This component doesn't render anything
}

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <Router>
      {/* The ScrollManager must be inside the Router to use useLocation */}
      <ScrollManager />

      <div className={`app-wrapper ${isModalOpen ? 'ar-blur-bg' : ''}`}>
        <Nav onBookClick={openModal} />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home onBookClick={openModal}  />} />
            <Route path="/services" element={<ServicesPage onBookClick={openModal}/>} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>

        <Footer />
      </div>

      <BookingModal isOpen={isModalOpen} onClose={closeModal} />
    </Router>
  );
}

export default App;