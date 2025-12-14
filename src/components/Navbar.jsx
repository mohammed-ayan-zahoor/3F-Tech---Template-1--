import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        <div className="navbar-logo">
          <span className="logo-3f">3F</span> 
          <span className="logo-tech">Tech Solutions</span>
        </div>
        
        <ul className="navbar-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#team">Team</a></li>
          <li><a href="#clients">Clients</a></li>
          <li><a href="#contact" className="btn-outline">Contact Us</a></li>
        </ul>

        <div className="navbar-mobile-toggle">
          {/* Mobile menu icon placeholder */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
