import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Menu, X } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Helper to determine active link
  const isActive = (path) => currentPath === path;

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo-section">
          <Link to="/" onClick={closeMenu}>
            <img src="/logo.png" alt="SC Logo" style={{ height: '45px', objectFit: 'contain' }} />
          </Link>
          <div className="logo-text">
            <h1>SHIDHER & CO</h1>
            <p className="gold-subtitle">GST & TAX CONSULTANT</p>
          </div>
        </div>
        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <a href="/#consultation" className="btn-primary flex-link desktop-only" style={{ padding: '10px 20px', textDecoration: 'none' }}>
            <Calendar size={16} /> Book Consultation
          </a>
          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle Menu">
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Sidebar Overlay */}
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={closeMenu}></div>

      {/* Sidebar Drawer */}
      <aside className={`sidebar-drawer ${isOpen ? 'open' : ''}`}>
        <button className="sidebar-close-btn" onClick={closeMenu} aria-label="Close Menu">
          <X size={28} />
        </button>

        <nav className="sidebar-nav">
          <a href="/#" className={`sidebar-nav-link ${isActive('/') ? 'active' : ''}`} onClick={closeMenu}>
            Home
          </a>
          <a href="/#about" className="sidebar-nav-link" onClick={closeMenu}>
            About Us
          </a>
          <a href="/#services" className="sidebar-nav-link" onClick={closeMenu}>
            Services
          </a>
          <a href="/#consultation" className="sidebar-nav-link" onClick={closeMenu}>
            Book Consultation
          </a>
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
