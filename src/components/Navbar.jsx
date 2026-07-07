import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Calendar, Menu } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo-section">
        <Link to="/">
          <img src="/logo.png" alt="SC Logo" style={{ height: '45px', objectFit: 'contain' }} />
        </Link>
        <div className="logo-text">
          <h1>SHIDHER & CO</h1>
          <p className="gold-subtitle">GST & TAX CONSULTANT</p>
        </div>
      </div>
      {/* Navigation menu removed as requested */}
      <a href="/#consultation" className="btn-primary flex-link desktop-only" style={{ padding: '10px 20px', textDecoration: 'none' }}>
        <Calendar size={16} /> Book Consultation
      </a>
      <button className="mobile-menu-btn">
        <Menu size={28} />
      </button>
    </header>
  );
};

export default Navbar;
