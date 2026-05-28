import React from 'react';
import { ArrowRight, Globe, ShoppingCart, Cpu, CheckCircle, Star, Shield, Zap, DollarSign, Headphones } from 'lucide-react';

export default function Home({ setCurrentPage }) {
  const handleNavClick = (id) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    {
      icon: <Globe className="service-icon text-cyan" size={32} />,
      title: 'Website Development',
      desc: 'High-performance, SEO-friendly corporate and marketing websites with custom responsive designs.',
      color: 'cyan'
    },
    {
      icon: <Cpu className="service-icon text-violet" size={32} />,
      title: 'Custom Web Apps',
      desc: 'Scalable CRM, HRM, and ERP software tailored to optimize your operations and customer experiences.',
      color: 'violet'
    },
    {
      icon: <ShoppingCart className="service-icon text-pink" size={32} />,
      title: 'eCommerce Solutions',
      desc: 'Seamless shopping platforms with custom cart systems, secure checkouts, and easy administration.',
      color: 'pink'
    },
    {
      icon: <Globe className="service-icon text-green" size={32} />,
      title: 'WordPress Development',
      desc: 'Fully optimized, editable custom themes and custom plugins matching business layouts.',
      color: 'green'
    }
  ];

  const highlights = [
    { icon: <Shield size={24} />, title: 'Experienced Developers', desc: 'A vetted team of developers fluent in modern technology stacks.' },
    { icon: <Zap size={24} />, title: 'Custom Solutions', desc: 'No cookie-cutter templates. We build specifically for your workflow and audience.' },
    { icon: <DollarSign size={24} />, title: 'Affordable Pricing', desc: 'Flexible engagement models designed to maximize ROI for startups and SMEs.' },
    { icon: <Cpu size={24} />, title: 'Modern Technologies', desc: 'Leveraging Laravel, React, Node.js, and WordPress to ensure longevity.' },
    { icon: <Headphones size={24} />, title: 'Fast Support', desc: 'Dedicated maintenance pipelines and support SLAs for your peace of mind.' }
  ];

  const previewProjects = [
    { title: 'Omni Retail eCommerce', category: 'eCommerce', desc: 'React & Laravel powered retail catalog with advanced search and secure payment gateway integration.', tech: ['React', 'Laravel', 'MySQL'] },
    { title: 'Prime HR Portal', category: 'Custom App', desc: 'Internal HRM employee dashboard featuring shift tracking, leave approvals, and role management.', tech: ['Node.js', 'React', 'MongoDB'] },
    { title: 'Apex Global Website', category: 'Web Development', desc: 'Supercharged corporate site with high-performance metrics, responsive typography, and HubSpot integration.', tech: ['HTML/CSS', 'JS', 'PHP'] }
  ];

  const testimonials = [
    {
      quote: "VoidEx turned our outdated inventory tool into a fast, modern ERP application. Our operations efficiency increased by 30% in just two months.",
      author: "Sarah Jenkins",
      role: "Operations Director, Omni Retail Group"
    },
    {
      quote: "The team delivered our SaaS startup landing page and dashboard ahead of schedule. The code was exceptionally clean and well-documented.",
      author: "David Chen",
      role: "Founder, Apex Web Services"
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section section">
        <div className="container hero-container animate-scroll">
          <div className="hero-content">
            <span className="badge">Next-Gen Digital Agency</span>
            <h1 className="hero-title">
              Build Smart <span className="gradient-text">Digital Solutions</span>
            </h1>
            <p className="hero-subtitle">
              Professional Website, eCommerce, WordPress, and Custom Application Development tailored to scale your brand and streamline operations.
            </p>
            <div className="hero-actions">
              <a href="#/contact" className="btn btn-primary" onClick={() => handleNavClick('contact')}>
                Get Started <ArrowRight size={18} />
              </a>
              <a href="#/services" className="btn btn-secondary" onClick={() => handleNavClick('services')}>
                Explore Services
              </a>
            </div>
          </div>
          <div className="hero-graphic">
            <div className="graphic-circle outer-circle"></div>
            <div className="graphic-circle inner-circle">
              <img src="/logo_emblem.png" alt="VoidEx Emblem" className="hero-logo-img" />
            </div>
            {/* Decorative background blurs */}
            <div className="glow-bubble glow-1"></div>
            <div className="glow-bubble glow-2"></div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="metrics-section">
        <div className="container">
          <div className="metrics-grid glass-panel">
            <div className="metric-item">
              <h3 className="metric-number text-primary">80+</h3>
              <p className="metric-label">Projects Completed</p>
            </div>
            <div className="metric-divider"></div>
            <div className="metric-item">
              <h3 className="metric-number text-secondary">99%</h3>
              <p className="metric-label">Client Satisfaction</p>
            </div>
            <div className="metric-divider"></div>
            <div className="metric-item">
              <h3 className="metric-number text-accent">5+</h3>
              <p className="metric-label">Years Avg Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Excerpt Section */}
      <section className="about-excerpt-section section">
        <div className="container grid-2 animate-scroll">
          <div className="about-text-content">
            <span className="section-subtitle">Who We Are</span>
            <h2 className="section-title">We Deliver Excellence In Technology</h2>
            <p className="lead-paragraph">
              VoidEx is a modern development studio dedicated to engineering premium web products. We fuse sleek, responsive UI design with robust, scalable backend logic to help businesses compete in a digital-first economy.
            </p>
            <div className="about-highlights-list">
              <div className="about-highlight-item">
                <CheckCircle className="highlight-check" size={20} />
                <div>
                  <h4>Client-First Philosophy</h4>
                  <p>We work in close collaboration with your team to deliver results matching your exact goals.</p>
                </div>
              </div>
              <div className="about-highlight-item">
                <CheckCircle className="highlight-check" size={20} />
                <div>
                  <h4>Future-Proof Standards</h4>
                  <p>Our codebases are structured cleanly and written with performant frameworks to scale with your traffic.</p>
                </div>
              </div>
            </div>
            <button className="btn btn-secondary mt-2" onClick={() => handleNavClick('about')}>
              Learn More About Us
            </button>
          </div>
          <div className="about-image-mockup">
            <div className="glass-card mockup-card mockup-1 animate-float">
              <div className="mockup-header">
                <span className="mockup-dot red"></span>
                <span className="mockup-dot yellow"></span>
                <span className="mockup-dot green"></span>
              </div>
              <div className="mockup-body">
                <pre><code>{`const voidex = {
  mission: "Empower businesses",
  vision: "Clean scalable code",
  values: ["Quality", "Trust", "Speed"]
};`}</code></pre>
              </div>
            </div>
            <div className="glass-card mockup-card mockup-2 animate-float-delay">
              <h4>System Analytics</h4>
              <div className="bar-chart">
                <div className="chart-bar bar-1"></div>
                <div className="chart-bar bar-2"></div>
                <div className="chart-bar bar-3"></div>
              </div>
              <p>Growth: +45%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="services-overview-section section bg-accent-glow">
        <div className="container">
          <div className="section-header animate-scroll">
            <span className="section-subtitle">What We Do</span>
            <h2 className="section-title">Core Development Services</h2>
            <p>Our services cover the full software product lifecycle, from initial UI layouts to secure deployments.</p>
          </div>

          <div className="services-grid animate-scroll">
            {services.map((service, idx) => (
              <div key={idx} className="glass-card service-card">
                <div className="service-icon-wrapper">
                  {service.icon}
                </div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.desc}</p>
                <a href="#/services" className="service-learn-more" onClick={() => handleNavClick('services')}>
                  Read Details <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us-section section">
        <div className="container">
          <div className="section-header animate-scroll">
            <span className="section-subtitle">Why VoidEx</span>
            <h2 className="section-title">A Technical Partner You Can Rely On</h2>
            <p>We combine business insights with robust engineering to deliver clean, custom web solutions.</p>
          </div>

          <div className="why-grid animate-scroll">
            {highlights.map((item, idx) => (
              <div key={idx} className="glass-card why-card">
                <div className="why-icon-wrapper text-primary">
                  {item.icon}
                </div>
                <h3 className="why-card-title">{item.title}</h3>
                <p className="why-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="portfolio-preview-section section bg-accent-glow">
        <div className="container">
          <div className="section-header animate-scroll">
            <span className="section-subtitle">Recent Works</span>
            <h2 className="section-title">Featured Solutions</h2>
            <p>A quick look at some of the custom applications and websites we have built recently.</p>
          </div>

          <div className="portfolio-preview-grid animate-scroll">
            {previewProjects.map((project, idx) => (
              <div key={idx} className="glass-card project-preview-card">
                <span className="badge badge-sm project-badge">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tech-tags">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="center-actions animate-scroll mt-4">
            <button className="btn btn-secondary" onClick={() => handleNavClick('portfolio')}>
              View All Projects <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section section">
        <div className="container">
          <div className="section-header animate-scroll">
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title">What Our Clients Say</h2>
            <p>Hear from company executives and business owners who have launched platforms with VoidEx.</p>
          </div>

          <div className="testimonials-grid animate-scroll">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-card testimonial-card">
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="star-icon filled" />
                  ))}
                </div>
                <p className="quote-text">"{t.quote}"</p>
                <div className="quote-author">
                  <h4 className="author-name">{t.author}</h4>
                  <p className="author-role">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <div className="glass-panel cta-panel animate-scroll">
            <div className="cta-content">
              <h2 className="cta-title">Ready To Launch Your Next Project?</h2>
              <p className="cta-desc">
                Contact our development consultants today for a free scoping consultation. Let's outline a technical roadmap to build your custom application or website.
              </p>
              <div className="cta-actions">
                <button className="btn btn-primary" onClick={() => handleNavClick('contact')}>
                  Get Scoping Consultation <ArrowRight size={18} />
                </button>
              </div>
            </div>
            {/* Ambient backdrop graphics */}
            <div className="cta-glow glow-1"></div>
            <div className="cta-glow glow-2"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
