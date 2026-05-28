import React from 'react';
import { Globe, ShoppingCart, Cpu, Check, Briefcase, FileCode, Users, Layers, ShieldCheck, BarChart3, Database } from 'lucide-react';
import { WordPressIcon } from '../components/Icons';

export default function Services({ setCurrentPage }) {
  const handleNavClick = (id) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const detailedServices = [
    {
      id: 'web-dev',
      icon: <Globe size={40} className="service-detail-icon text-cyan" />,
      title: 'Website Development',
      tagline: 'Fast, Responsive, and SEO-optimized Web Architectures',
      desc: 'We engineer professional marketing, product showcase, and corporate portal websites. Our code is built completely from scratch using clean semantic markup and modern styling practices to ensure maximum performance and responsive fidelity across all screen sizes.',
      features: [
        'Responsive layout design supporting fluid scaling',
        'Optimized Largest Contentful Paint (LCP) performance under 3s',
        'SEO-friendly structure with proper meta tagging and schemas',
        'Mobile and tablet viewport layouts tested across devices',
        'Custom admin dashboards for content edits and analytics'
      ],
      colorClass: 'cyan'
    },
    {
      id: 'wordpress',
      icon: <WordPressIcon size={40} className="service-detail-icon text-green" />,
      title: 'WordPress Solutions',
      tagline: 'Bespoke Themes and Secure Plugin Integrations',
      desc: 'WordPress powers a vast portion of the web, but generic templates cause slow loading and security vulnerabilities. We build completely custom themes that match your branding layout perfectly, and construct secure plugin code that handles logic without bloat.',
      features: [
        'Custom theme creation matching Figma layouts perfectly',
        'Clean plugin development to support custom post types and taxonomies',
        'Rigorous security hardening and vulnerability patches',
        'Speed optimization via query caching and image processing',
        'Easy, streamlined block editor configurations for content editors'
      ],
      colorClass: 'green'
    },
    {
      id: 'ecommerce',
      icon: <ShoppingCart size={40} className="service-detail-icon text-pink" />,
      title: 'eCommerce Platforms',
      tagline: 'High-Conversion Online Shopping Architectures',
      desc: 'We build secure, high-performing eCommerce platforms with custom cart logic, responsive catalogs, and secure checkouts. By integrating reliable payment gateways and database queries, we deliver shopping experiences that drive conversions and user trust.',
      features: [
        'Secure checkout pipelines and payment gateway integrations (Stripe, PayPal)',
        'Optimized product catalogs with client-side category filtering',
        'Advanced order tracking, invoice generation, and custom workflows',
        'Responsive administration tools for inventory management',
        'Database structures supporting high-volume operations and query caching'
      ],
      colorClass: 'pink'
    },
    {
      id: 'custom-apps',
      icon: <Cpu size={40} className="service-detail-icon text-violet" />,
      title: 'Custom Web Applications',
      tagline: 'Tailor-Made Systems to Streamline Operations',
      desc: 'When standard SaaS tools fail to support your workflow, we construct custom web applications tailored to your requirements. We build scalable backend databases, role-based dashboards, and interactive panels that streamline operations.',
      features: [
        'Scalable API-driven architectures (Laravel, Express, Node.js)',
        'Role-based access control (RBAC) and JWT authentication',
        'Responsive analytics dashboards with interactive graphs and tables',
        'Automated document exports (PDF, Excel) and email integrations',
        'System logs and error monitoring tools'
      ],
      colorClass: 'violet',
      solutions: [
        { name: 'CRM Systems', desc: 'Manage leads, pipeline metrics, and client communications in one custom interface.' },
        { name: 'HRM Portals', desc: 'Track employee shifts, payroll logs, vacation approvals, and files securely.' },
        { name: 'ERP Software', desc: 'Integrate supply chains, manufacturing records, and billing tools.' },
        { name: 'Booking Engines', desc: 'Custom reservations calendars, appointment schedulers, and alerts.' },
        { name: 'Management Dashboards', desc: 'Track project stages, tasks, and task timers across departments.' },
        { name: 'Client Portals', desc: 'Provide customers with secure document downloads and invoice payment tools.' }
      ]
    }
  ];

  return (
    <div className="services-page">
      {/* Hero Banner */}
      <section className="services-hero-section section">
        <div className="container animate-scroll">
          <span className="badge">Expertise</span>
          <h1 className="services-title">
            Our <span className="gradient-text">Development Services</span>
          </h1>
          <p className="services-subtitle">
            We deliver tailored frontend styling and secure backend systems to scale business operations.
          </p>
        </div>
      </section>

      {/* Services Detail List */}
      <section className="services-detail-list section bg-accent-glow">
        <div className="container">
          {detailedServices.map((service, idx) => (
            <div key={service.id} className="service-detail-block animate-scroll" id={service.id}>
              <div className={`service-detail-grid ${idx % 2 === 1 ? 'reverse-grid' : ''}`}>
                <div className="service-detail-info">
                  <div className="service-detail-header">
                    {service.icon}
                    <div>
                      <span className={`service-tag-badge text-${service.colorClass}`}>{service.title}</span>
                      <h2 className="service-detail-title">{service.tagline}</h2>
                    </div>
                  </div>
                  <p className="service-detail-desc">{service.desc}</p>
                  
                  <div className="service-features-list">
                    {service.features.map((feat, fidx) => (
                      <div key={fidx} className="service-feature-item">
                        <Check className="feature-check-icon text-primary" size={16} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button onClick={() => handleNavClick('contact')} className="btn btn-primary mt-2">
                    Book {service.title} Consultation
                  </button>
                </div>

                <div className="service-detail-display">
                  {service.solutions ? (
                    <div className="custom-solutions-grid">
                      {service.solutions.map((sol, sidx) => (
                        <div key={sidx} className="glass-card solution-item-card">
                          <h4>{sol.name}</h4>
                          <p>{sol.desc}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="glass-card service-visual-card">
                      <div className="visual-window-header">
                        <span className="window-dot red"></span>
                        <span className="window-dot yellow"></span>
                        <span className="window-dot green"></span>
                        <span className="window-title-bar">{service.title} Dashboard</span>
                      </div>
                      <div className="visual-window-body">
                        <div className="visual-skeleton-nav"></div>
                        <div className="visual-skeleton-content">
                          <div className="skeleton-bar title"></div>
                          <div className="skeleton-row">
                            <div className="skeleton-bar half"></div>
                            <div className="skeleton-bar half"></div>
                          </div>
                          <div className="skeleton-bar full"></div>
                          <div className="skeleton-bar three-quarter"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Conversion Banner */}
      <section className="services-cta-section section">
        <div className="container">
          <div className="glass-panel services-cta-panel animate-scroll">
            <h2 className="cta-title">Need a Custom Web Solution?</h2>
            <p className="cta-desc">
              Whether you need to launch a secure eCommerce portal, custom CRM software, or optimize a WordPress corporate system, our engineers are ready to build it.
            </p>
            <button className="btn btn-primary" onClick={() => handleNavClick('contact')}>
              Let's Talk About Your Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
