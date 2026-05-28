import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Technologies from './pages/Technologies';
import Contact from './pages/Contact';
import Legal from './pages/Legal';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('voidex-theme');
    if (saved) return saved;
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  });

  // Handle Routing via URL Hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      let targetPage = 'home';
      
      if (hash.startsWith('#/about')) targetPage = 'about';
      else if (hash.startsWith('#/services')) targetPage = 'services';
      else if (hash.startsWith('#/portfolio')) targetPage = 'portfolio';
      else if (hash.startsWith('#/technologies')) targetPage = 'technologies';
      else if (hash.startsWith('#/contact')) targetPage = 'contact';
      else if (hash.startsWith('#/privacy')) targetPage = 'privacy';
      else if (hash.startsWith('#/terms')) targetPage = 'terms';
      
      setCurrentPage(targetPage);
      window.scrollTo({ top: 0 });
    };

    window.addEventListener('hashchange', handleHashChange);
    // Execute on initial render
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync Theme State with Document Class & LocalStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem('voidex-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // SEO Updates (Dynamic Titles and Meta Descriptions)
  useEffect(() => {
    const seoConfig = {
      home: {
        title: 'VoidEx | Custom Website & Web Application Development',
        desc: 'Professional Website, eCommerce, WordPress, and Custom Application Development tailored to scale your brand and streamline operations.'
      },
      about: {
        title: 'About Us | VoidEx',
        desc: 'Meet our development team and learn about our mission to deliver premium custom code and scalable web software.'
      },
      services: {
        title: 'Our Services | VoidEx',
        desc: 'Explore our corporate services: website development, custom web applications (CRM, HRM, ERP), eCommerce shop setups, and bespoke WordPress systems.'
      },
      portfolio: {
        title: 'Bespoke Projects & Portfolio | VoidEx',
        desc: 'View case studies of custom applications, WooCommerce setups, and corporate websites launched by our developers.'
      },
      technologies: {
        title: 'Tech Stack & Technical Expertise | VoidEx',
        desc: 'Learn how we apply Laravel, React, Node.js, PHP, MySQL, and WordPress to design future-proof systems.'
      },
      contact: {
        title: 'Contact Us | VoidEx',
        desc: 'Submit a project scope inquiry to start a technical consultation for custom applications or website engineering.'
      },
      privacy: {
        title: 'Privacy Policy | VoidEx',
        desc: 'Read how VoidEx collects and processes your personal details during project scoping.'
      },
      terms: {
        title: 'Terms & Conditions | VoidEx',
        desc: 'Review the rules and legal binding terms governing our corporate website and scoping estimates.'
      }
    };

    const currentSeo = seoConfig[currentPage] || seoConfig.home;
    document.title = currentSeo.title;

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = currentSeo.desc;
  }, [currentPage]);

  // CSS Animation Timeline Polyfill for browsers that do not support view()
  useEffect(() => {
    if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { 
          threshold: 0.05,
          rootMargin: '0px 0px -40px 0px'
        }
      );

      const animatedElements = document.querySelectorAll('.animate-scroll');
      animatedElements.forEach(el => observer.observe(el));

      return () => {
        animatedElements.forEach(el => observer.unobserve(el));
      };
    }
  }, [currentPage]); // Re-observe elements when current page changes!

  // Render Page Content Component
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'services':
        return <Services setCurrentPage={setCurrentPage} />;
      case 'portfolio':
        return <Portfolio />;
      case 'technologies':
        return <Technologies />;
      case 'contact':
        return <Contact />;
      case 'privacy':
        return <Legal type="privacy" />;
      case 'terms':
        return <Legal type="terms" />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app-wrapper">
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <main className="main-content">
        {renderPage()}
      </main>

      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
