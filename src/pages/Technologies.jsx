import React from 'react';
import { Code2, Server, Database, Layout, Cpu, FileCode, CheckCircle } from 'lucide-react';

export default function Technologies() {
  const techStack = [
    {
      name: 'React',
      category: 'Frontend Framework',
      icon: <Layout className="tech-icon text-cyan" size={32} />,
      level: 95,
      levelLabel: 'Expert / Senior Level',
      desc: 'We engineer highly interactive, single-page client dashboards and responsive templates using React. By optimizing rendering thresholds and state containment, we guarantee smooth customer experiences.'
    },
    {
      name: 'Laravel',
      category: 'Backend Framework',
      icon: <Server className="tech-icon text-pink" size={32} />,
      level: 90,
      levelLabel: 'Expert / Enterprise Integration',
      desc: 'Laravel is our choice for custom databases and secure backends. We construct scalable RESTful APIs, manage complex relational structures, and handle authentication with Laravel Sanctum.'
    },
    {
      name: 'Node.js & Express',
      category: 'Backend Runtime',
      icon: <Cpu className="tech-icon text-green" size={32} />,
      level: 85,
      levelLabel: 'Advanced / Real-Time Systems',
      desc: 'For high-throughput requirements and real-time synchronizations, we utilize Node.js. It powers our microservice integrations, webhooks dispatchers, and live-tracking booking tools.'
    },
    {
      name: 'WordPress PHP',
      category: 'CMS Architecture',
      icon: <FileCode className="tech-icon text-blue" size={32} />,
      level: 95,
      levelLabel: 'Senior Bespoke Development',
      desc: 'We develop custom themes from Figma files without heavy visual builder templates. We create secure PHP templates and custom Gutenburg blocks to give clients streamlined editing interfaces.'
    },
    {
      name: 'MySQL & PostgreSQL',
      category: 'Database Management',
      icon: <Database className="tech-icon text-violet" size={32} />,
      level: 90,
      levelLabel: 'Expert Database Design',
      desc: 'A web app is only as fast as its database. We design relational structures, create indexes, optimize SQL queries, and implement caching layers (Redis) to support high user traffic.'
    },
    {
      name: 'JavaScript (ES6+)',
      category: 'Programming Language',
      icon: <Code2 className="tech-icon text-yellow" size={32} />,
      level: 95,
      levelLabel: 'Expert / Advanced Logic',
      desc: 'Vanilla JS is the foundation of our scripting. We write modular, clean codebases using promises, async/await, DOM manipulations, and Web APIs without relying on unnecessary external NPM libraries.'
    },
    {
      name: 'HTML5 & CSS3',
      category: 'Core Layout & Design',
      icon: <Layout className="tech-icon text-orange" size={32} />,
      level: 100,
      levelLabel: 'Mastery / Fluid Responsive Systems',
      desc: 'We are experts in CSS Grid, Flexbox layouts, CSS variables, and modern web specifications (container queries, subgrid, scroll animations). We write semantic, accessible HTML templates.'
    },
    {
      name: 'PHP',
      category: 'Core Backend Language',
      icon: <Server className="tech-icon text-indigo" size={32} />,
      level: 90,
      levelLabel: 'Advanced Core Engineering',
      desc: 'Standard OOP PHP forms the engine of our WordPress and Laravel solutions. We write modern, strict-typed PHP that complies with PSR standards and processes server tasks quickly.'
    }
  ];

  return (
    <div className="technologies-page">
      {/* Hero Header */}
      <section className="tech-hero-section section">
        <div className="container animate-scroll">
          <span className="badge">Tech Stack</span>
          <h1 className="tech-title">
            Our Technical <span className="gradient-text">Expertise</span>
          </h1>
          <p className="tech-subtitle">
            A look at the programming languages, database structures, and styling engines our developers use to build products.
          </p>
        </div>
      </section>

      {/* Main Technology Grid */}
      <section className="tech-grid-section section bg-accent-glow">
        <div className="container">
          <div className="tech-main-grid animate-scroll">
            {techStack.map((tech, idx) => (
              <div key={idx} className="glass-card tech-card">
                <div className="tech-card-header">
                  <div className="tech-icon-wrapper">
                    {tech.icon}
                  </div>
                  <div>
                    <span className="tech-cat-label">{tech.category}</span>
                    <h3 className="tech-card-name">{tech.name}</h3>
                  </div>
                </div>

                <p className="tech-card-desc">{tech.desc}</p>

                {/* Skill Level Meter */}
                <div className="tech-skill-level">
                  <div className="skill-meta">
                    <span className="skill-label">Expertise Level:</span>
                    <span className="skill-percentage">{tech.level}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div 
                      className="skill-bar-fill" 
                      style={{ width: `${tech.level}%` }}
                    ></div>
                  </div>
                  <span className="skill-level-desc text-primary">{tech.levelLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Standards Section */}
      <section className="standards-section section">
        <div className="container grid-2 animate-scroll">
          <div className="standards-content">
            <span className="section-subtitle">Standards</span>
            <h2 className="section-title">We Write Clean, Compliant, and Scalable Code</h2>
            <p className="lead-paragraph">
              We do not just compile code to run; we write it to last. Our engineers follow industry conventions to make sure your codebase remains manageable.
            </p>
            <div className="standards-checklist">
              <div className="standard-check-item">
                <CheckCircle className="check-icon text-primary" size={18} />
                <span>**Semantic Markups:** Ensuring screen reader and search crawler (SEO) accessibility.</span>
              </div>
              <div className="standard-check-item">
                <CheckCircle className="check-icon text-primary" size={18} />
                <span>**Modern CSS variables:** Ensuring light/dark theming and modular responsive scaling.</span>
              </div>
              <div className="standard-check-item">
                <CheckCircle className="check-icon text-primary" size={18} />
                <span>**Strict Database Indexes:** Preventing database bottlenecks as sales transactions scale.</span>
              </div>
              <div className="standard-check-item">
                <CheckCircle className="check-icon text-primary" size={18} />
                <span>**Secure API design:** Shielding server databases with input sanitizations and JWT validation.</span>
              </div>
            </div>
          </div>
          <div className="standards-graphic">
            <div className="glass-card terminal-card animate-float">
              <div className="terminal-header">
                <span className="term-dot red"></span>
                <span className="term-dot yellow"></span>
                <span className="term-dot green"></span>
                <span className="term-title">Code Audit logs</span>
              </div>
              <div className="terminal-body">
                <p className="line text-green">$ npm run lint</p>
                <p className="line text-muted">&gt; Running code standard audit...</p>
                <p className="line text-green">✔ 0 lint warnings. 0 errors found.</p>
                <p className="line text-green">$ npm run test:perf</p>
                <p className="line text-muted">&gt; Running Lighthouse Performance check...</p>
                <p className="line text-cyan">Performance: 98 | Accessibility: 100 | Best Practices: 100</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
