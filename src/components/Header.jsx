import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Cpu } from 'lucide-react';

export default function Header({ currentPage, setCurrentPage, theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', hash: '#/' },
    { id: 'about', label: 'About Us', hash: '#/about' },
    { id: 'services', label: 'Services', hash: '#/services' },
    { id: 'portfolio', label: 'Portfolio', hash: '#/portfolio' },
    { id: 'technologies', label: 'Technologies', hash: '#/technologies' },
    { id: 'contact', label: 'Contact Us', hash: '#/contact' },
  ];

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setIsOpen(false);
  };

  return (
    <header className={`site-header glass-panel ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#/" className="logo" onClick={() => handleNavClick('home')}>
          <div className="logo-img-wrapper">
            <img src="/logo_emblem.png" alt="VoidEx Logo" className="logo-img-emblem" />
          </div>
          <span className="logo-text">
            Void<span className="gradient-text">Ex</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.hash}
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="header-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle btn-icon"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <a 
            href="#/contact" 
            className="btn btn-primary btn-sm btn-header"
            onClick={() => handleNavClick('contact')}
          >
            Get Started
          </a>

          {/* Mobile Menu Btn */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="mobile-menu-toggle btn-icon"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav-drawer glass-panel ${isOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.hash}
              className={`mobile-nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#/contact"
            className="btn btn-primary mobile-cta-btn"
            onClick={() => handleNavClick('contact')}
          >
            Get Started
          </a>
        </nav>
      </div>
    </header>
  );
}
