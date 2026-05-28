import { Mail, Phone, MapPin, ChevronRight, MessageSquare } from 'lucide-react';
import { LinkedInIcon, TwitterIcon, GitHubIcon } from './Icons';

export default function Footer({ setCurrentPage }) {
  const handleNavClick = (id) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-col branding-col">
            <a href="#/" className="logo" onClick={() => handleNavClick('home')}>
              <div className="logo-img-wrapper">
                <img src="/logo_emblem.png" alt="VoidEx Logo" className="logo-img-emblem" />
              </div>
              <span className="logo-text">Void<span className="gradient-text">Ex</span></span>
            </a>
            <p className="footer-desc">
              Building smart digital solutions. We design and develop custom websites, high-performance eCommerce platforms, and tailor-made web applications to accelerate business growth.
            </p>
            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link-btn" aria-label="LinkedIn">
                <LinkedInIcon size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link-btn" aria-label="Twitter">
                <TwitterIcon size={18} fill="currentColor" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link-btn" aria-label="GitHub">
                <GitHubIcon size={18} />
              </a>
            </div>
          </div>

          <div className="footer-col links-col">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <a href="#/" onClick={() => handleNavClick('home')}>
                  <ChevronRight size={14} /> Home
                </a>
              </li>
              <li>
                <a href="#/about" onClick={() => handleNavClick('about')}>
                  <ChevronRight size={14} /> About Us
                </a>
              </li>
              <li>
                <a href="#/services" onClick={() => handleNavClick('services')}>
                  <ChevronRight size={14} /> Our Services
                </a>
              </li>
              <li>
                <a href="#/portfolio" onClick={() => handleNavClick('portfolio')}>
                  <ChevronRight size={14} /> Portfolio
                </a>
              </li>
              <li>
                <a href="#/technologies" onClick={() => handleNavClick('technologies')}>
                  <ChevronRight size={14} /> Technologies
                </a>
              </li>
              <li>
                <a href="#/contact" onClick={() => handleNavClick('contact')}>
                  <ChevronRight size={14} /> Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col links-col">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              <li>
                <a href="#/services" onClick={() => handleNavClick('services')}>
                  <ChevronRight size={14} /> Website Development
                </a>
              </li>
              <li>
                <a href="#/services" onClick={() => handleNavClick('services')}>
                  <ChevronRight size={14} /> WordPress Development
                </a>
              </li>
              <li>
                <a href="#/services" onClick={() => handleNavClick('services')}>
                  <ChevronRight size={14} /> eCommerce Solutions
                </a>
              </li>
              <li>
                <a href="#/services" onClick={() => handleNavClick('services')}>
                  <ChevronRight size={14} /> Custom Web Applications
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col contact-col">
            <h3 className="footer-title">Contact Info</h3>
            <ul className="footer-contact-details">
              <li>
                <MapPin className="contact-icon text-primary" size={16} />
                <span>101 Innovation Hub, Tech City, NY 10001</span>
              </li>
              <li>
                <Mail className="contact-icon text-primary" size={16} />
                <a href="mailto:info@voidex.com">info@voidex.com</a>
              </li>
              <li>
                <Phone className="contact-icon text-primary" size={16} />
                <a href="tel:+15550199">+1 (555) 0199</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-container">
            <p className="copyright">&copy; {currentYear} VoidEx. All rights reserved.</p>
            <div className="footer-legal-links">
              <a href="#/privacy" onClick={() => handleNavClick('privacy')}>Privacy Policy</a>
              <a href="#/terms" onClick={() => handleNavClick('terms')}>Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Widget */}
      <a
        href="https://wa.me/15550199?text=Hello%20VoidEx,%20I'm%20interested%20in%20your%20services!"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float-btn"
        aria-label="Chat on WhatsApp"
      >
        <span className="whatsapp-tooltip">Chat with us!</span>
        <MessageSquare size={24} />
      </a>
    </>
  );
}
