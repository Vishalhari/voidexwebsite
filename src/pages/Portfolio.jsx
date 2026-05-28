import React, { useState } from 'react';
import { X, ExternalLink, Filter, Layers, Globe, ShoppingCart, Cpu } from 'lucide-react';
import { WordPressIcon } from '../components/Icons';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = [
    { id: 'all', label: 'All Projects', icon: <Layers size={14} /> },
    { id: 'web-dev', label: 'Web Dev', icon: <Globe size={14} /> },
    { id: 'wordpress', label: 'WordPress', icon: <WordPressIcon size={14} /> },
    { id: 'ecommerce', label: 'eCommerce', icon: <ShoppingCart size={14} /> },
    { id: 'custom-apps', label: 'Custom Apps', icon: <Cpu size={14} /> },
  ];

  const projects = [
    {
      id: 1,
      title: 'Omni Retail eCommerce',
      category: 'ecommerce',
      categoryLabel: 'eCommerce Solutions',
      shortDesc: 'React & Laravel powered catalog with custom checkouts.',
      longDesc: 'A full-featured eCommerce application built for a retail brand. Features a highly optimized React product filter layout that loads instantly, a secure Laravel API gateway, and integration with Stripe. Includes full administrative order tracking, product stock limits, and coupon logic.',
      tech: ['React', 'Laravel', 'MySQL', 'Stripe API', 'Vite'],
      client: 'Omni Retail Group',
      timeline: '3 Months',
      deliverables: ['Custom Product Search Engine', 'Shopping Cart State Synced to LocalStorage', 'Invoice Auto-Generator PDF', 'Dashboard for Stock Alerts']
    },
    {
      id: 2,
      title: 'Prime HR Portal',
      category: 'custom-apps',
      categoryLabel: 'Custom Web Apps',
      shortDesc: 'Internal HRM employee portal with shift logs.',
      longDesc: 'A tailor-made human resource portal to manage operations for a corporate services firm. Features role-based dashboards (Admin, Manager, Employee), calendar bookings for leaves, shift check-ins with geolocation validation, and exports for monthly payroll.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT Auth'],
      client: 'Prime Corporate Services',
      timeline: '4 Months',
      deliverables: ['Role-Based Authentication (RBAC)', 'Interactive Leave Calendar', 'Payroll PDF Exporter', 'Activity Audit Logs']
    },
    {
      id: 3,
      title: 'Apex Global Corporate Site',
      category: 'web-dev',
      categoryLabel: 'Website Development',
      shortDesc: 'High-performance site with responsive layouts.',
      longDesc: 'An enterprise corporate site showcasing consulting services. Focused heavily on Largest Contentful Paint (LCP) performance and core web vitals, resulting in page speed loads under 1.5 seconds. Incorporates HubSpot forms and contact tracking pipelines.',
      tech: ['HTML5', 'CSS3', 'JS', 'PHP', 'HubSpot CRM'],
      client: 'Apex Global Consulting',
      timeline: '6 Weeks',
      deliverables: ['Responsive fluid typography layout', 'HubSpot Form Embeds & Tracking', 'SEO Rich Snippet Schema', 'Image lazy-loading compression']
    },
    {
      id: 4,
      title: 'Deco blog Bespoke WordPress',
      category: 'wordpress',
      categoryLabel: 'WordPress Development',
      shortDesc: 'Clean, Gutenberg-integrated blog theme.',
      longDesc: 'A custom-built WordPress theme engineered from scratch for an interior design blog. Features custom block configurations allowing editors to arrange complex grids without styling errors, caching layer optimization, and MailChimp newsletter synchronization.',
      tech: ['WordPress PHP', 'Gutenberg Blocks', 'JavaScript', 'Tailored CSS', 'MailChimp API'],
      client: 'Deco Media Inc.',
      timeline: '5 Weeks',
      deliverables: ['Gutenberg Block Custom Layouts', 'SEO Title & Image Optimizations', 'Dynamic Caching Setup', 'Newsletter Sign-Up Overlays']
    },
    {
      id: 5,
      title: 'Apex CRM dashboard',
      category: 'custom-apps',
      categoryLabel: 'Custom Web Apps',
      shortDesc: 'Custom dashboard tracking sales pipelines.',
      longDesc: 'A sales portal built to monitor customer pipelines, lead scoring, and representative performance logs. Connects client contacts to email templates and features charting modules reporting month-over-month sales trends.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'ChartJS', 'JWT Auth'],
      client: 'Apex Global Consulting',
      timeline: '3.5 Months',
      deliverables: ['Lead Pipeline Drag-and-Drop KanBan', 'Monthly Sales Chart Widgets', 'Template Email Dispatcher', 'Daily Slack Notification Webhooks']
    },
    {
      id: 6,
      title: 'Green Grocery Shop',
      category: 'ecommerce',
      categoryLabel: 'eCommerce Solutions',
      shortDesc: 'Horizontal-scrolling shopping cart experience.',
      longDesc: 'An eCommerce app designed for a local bio-grocery chain. Features express cart checking, delivery schedule trackers, and interactive checkout validations for local delivery zip codes.',
      tech: ['WooCommerce', 'WordPress', 'Custom Theme', 'PayPal API', 'CSS Grid'],
      client: 'Green Grocers Co.',
      timeline: '2 Months',
      deliverables: ['WooCommerce custom hooks theme override', 'Zipcode validation checker', 'Scheduled delivery timepicker', 'WhatsApp query integration']
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="portfolio-page">
      {/* Hero Header */}
      <section className="portfolio-hero-section section">
        <div className="container animate-scroll">
          <span className="badge">Portfolio</span>
          <h1 className="portfolio-title">
            Featured <span className="gradient-text">Projects</span>
          </h1>
          <p className="portfolio-subtitle">
            Explore the responsive corporate websites and scalable web applications we have deployed.
          </p>
        </div>
      </section>

      {/* Main Filterable Gallery */}
      <section className="portfolio-gallery-section section bg-accent-glow">
        <div className="container">
          {/* Filters Bar */}
          <div className="portfolio-filters-bar animate-scroll">
            <span className="filter-header-text"><Filter size={16} /> Filters:</span>
            <div className="filter-tabs">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`filter-tab-btn glass-panel ${activeFilter === cat.id ? 'active' : ''}`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="portfolio-grid animate-scroll">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                className="glass-card project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-card-header">
                  <span className="badge badge-sm">{project.categoryLabel}</span>
                </div>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.shortDesc}</p>
                <div className="project-card-tech">
                  {project.tech.slice(0, 3).map((t, idx) => (
                    <span key={idx} className="tech-tag">{t}</span>
                  ))}
                  {project.tech.length > 3 && <span className="tech-tag-more">+{project.tech.length - 3}</span>}
                </div>
                <button className="project-view-details-btn btn-link">
                  View Case Study &rarr;
                </button>
              </div>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="no-projects-view glass-panel">
              <p>No projects found in this category yet. We are actively writing case studies for this section!</p>
            </div>
          )}
        </div>
      </section>

      {/* Case Study Lightbox Modal */}
      {selectedProject && (
        <div className="case-study-modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="glass-panel case-study-modal-content" onClick={e => e.stopPropagation()}>
            <button
              className="modal-close-btn btn-icon"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
            >
              <X size={20} />
            </button>

            <div className="modal-header-block">
              <span className="badge">{selectedProject.categoryLabel}</span>
              <h2 className="modal-title">{selectedProject.title}</h2>
            </div>

            <div className="modal-body-grid">
              <div className="modal-main-details">
                <h3>Project Overview</h3>
                <p className="project-long-desc">{selectedProject.longDesc}</p>

                <h3>Key Deliverables</h3>
                <ul className="modal-deliverables-list">
                  {selectedProject.deliverables.map((del, idx) => (
                    <li key={idx}>✓ {del}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-meta-sidebar">
                <div className="meta-card glass-panel">
                  <div className="meta-row">
                    <span className="meta-label">Client:</span>
                    <span className="meta-value">{selectedProject.client}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Timeline:</span>
                    <span className="meta-value">{selectedProject.timeline}</span>
                  </div>
                  <div className="meta-row-tech">
                    <span className="meta-label">Tech Stack:</span>
                    <div className="meta-tech-tags">
                      {selectedProject.tech.map((t, idx) => (
                        <span key={idx} className="tech-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer-actions">
              <button className="btn btn-secondary" onClick={() => setSelectedProject(null)}>
                Close
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => {
                  setSelectedProject(null);
                  // Quick redirect to contact page
                  window.location.hash = '#/contact';
                }}
              >
                Inquire About Similar Solution <ExternalLink size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
