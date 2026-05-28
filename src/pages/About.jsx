import React from 'react';
import { Target, Eye, Shield, Award, Users, Rocket, Milestone } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Shield className="value-icon text-cyan" size={24} />,
      title: 'Integrity First',
      desc: 'We prioritize honest scope estimates, transparent code standards, and secure user data across all operations.'
    },
    {
      icon: <Award className="value-icon text-violet" size={24} />,
      title: 'Uncompromised Quality',
      desc: 'We follow stringent testing pipelines, responsive CSS layouts, and logical file organization.'
    },
    {
      icon: <Users className="value-icon text-pink" size={24} />,
      title: 'True Partnership',
      desc: 'We work closely with client coordinators, behaving as an extended technical department rather than a third party.'
    },
    {
      icon: <Rocket className="value-icon text-green" size={24} />,
      title: 'Continuous Innovation',
      desc: 'We stay on top of baseline web specs, optimizing layouts with container queries, subgrids, and native APIs.'
    }
  ];

  const team = [
    { name: 'Marcus Sterling', role: 'Founder & Head of Tech', bio: 'Former Lead Architect with 12+ years of experience engineering secure cloud architectures and Laravel ecosystems.', initial: 'MS' },
    { name: 'Elena Rostova', role: 'Lead Frontend Engineer', bio: 'CSS enthusiast who specializes in modern UI development, fluid sizing systems, and accessible interactions.', initial: 'ER' },
    { name: 'Arjun Mehta', role: 'Full Stack Developer', bio: 'Expert in high-performance REST APIs, Node.js tooling, database optimization, and WordPress headless solutions.', initial: 'AM' },
    { name: 'Tariq Al-Fayed', role: 'eCommerce Specialist', bio: 'Expert in secure payment gateway integrations, WooCommerce custom systems, and Shopify headless builds.', initial: 'TF' }
  ];

  const milestones = [
    { year: '2021', title: 'Company Founded', desc: 'VoidEx starts operations in Tech City with a core focus on custom PHP and web styling workflows.' },
    { year: '2022', title: 'WordPress & WooCommerce Launch', desc: 'Introduces bespoke WordPress theme engineering and WooCommerce plugins to service regional retail brands.' },
    { year: '2023', title: 'React & Node.js Adoption', desc: 'Expands backend services to include enterprise Node.js microservices and highly responsive React frontend clients.' },
    { year: '2025', title: '80+ Digital Launches', desc: 'Reaches a milestone of eighty successful client deployments, establishing a robust lead conversion pattern.' }
  ];

  return (
    <div className="about-page">
      {/* Intro Hero */}
      <section className="about-hero-section section">
        <div className="container animate-scroll">
          <span className="badge">Our Journey</span>
          <h1 className="about-title">
            About <span className="gradient-text">VoidEx</span>
          </h1>
          <p className="about-subtitle">
            A specialized software engineering agency delivering premium custom code and styling systems.
          </p>
        </div>
      </section>

      {/* Overview Block */}
      <section className="about-overview-section section bg-accent-glow">
        <div className="container grid-2 animate-scroll">
          <div className="overview-content">
            <h2 className="section-title">We Code the Future of Your Business</h2>
            <p className="lead-paragraph">
              VoidEx was established with a singular focus: to replace low-quality templates with highly performant, custom-engineered digital systems. 
            </p>
            <p>
              We believe a corporate website is not just a digital brochure—it is a critical client acquisition and operational hub. By writing semantic code, optimizing loading thresholds, and building responsive structures, we help companies establish digital trust.
            </p>
          </div>
          <div className="overview-graphic">
            <div className="glass-card overview-stat-card animate-float">
              <h3>Empowering Business</h3>
              <p>We work with startups, SMEs, and agencies to deploy software that directly supports lead generation, customer support, and sales.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision Cards */}
      <section className="mission-vision-section section">
        <div className="container grid-2 animate-scroll">
          <div className="glass-card mission-card">
            <div className="card-icon-header text-primary">
              <Target size={36} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To engineer secure, modern, and accessible software solutions that help businesses scale, improve operational workflows, and convert site visitors into long-term clients. We are committed to technical excellence and logical coding.
            </p>
          </div>
          <div className="glass-card vision-card">
            <div className="card-icon-header text-secondary">
              <Eye size={36} />
            </div>
            <h3>Our Vision</h3>
            <p>
              To become a globally recognized engineering partner for brands seeking clean custom integrations. We envision a web defined by lightning-fast load times, beautiful responsive interactions, and robust application architectures.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section section bg-accent-glow">
        <div className="container">
          <div className="section-header animate-scroll">
            <span className="section-subtitle">Values</span>
            <h2 className="section-title">The Principles that Drive Us</h2>
            <p>Our work is guided by standard developer integrity, structured styling, and user-centric architecture.</p>
          </div>

          <div className="values-grid animate-scroll">
            {values.map((val, idx) => (
              <div key={idx} className="glass-card value-card">
                <div className="value-icon-wrapper">
                  {val.icon}
                </div>
                <h3 className="value-card-title">{val.title}</h3>
                <p className="value-card-desc">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section section">
        <div className="container">
          <div className="section-header animate-scroll">
            <span className="section-subtitle">Our Team</span>
            <h2 className="section-title">Meet the Engineers</h2>
            <p>A specialized team of software architects, frontend developers, and WooCommerce integrations experts.</p>
          </div>

          <div className="team-grid animate-scroll">
            {team.map((member, idx) => (
              <div key={idx} className="glass-card team-card">
                <div className="team-avatar">
                  <span>{member.initial}</span>
                </div>
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role text-primary">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="milestones-section section bg-accent-glow">
        <div className="container">
          <div className="section-header animate-scroll">
            <span className="section-subtitle">History</span>
            <h2 className="section-title">Milestones & Growth</h2>
            <p>Our progression from a local web agency to a full-stack engineering partner.</p>
          </div>

          <div className="milestones-timeline animate-scroll">
            {milestones.map((ms, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-badge glass-panel">
                  <span className="timeline-year text-primary">{ms.year}</span>
                </div>
                <div className="timeline-content glass-card">
                  <h3 className="timeline-title">{ms.title}</h3>
                  <p className="timeline-desc">{ms.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
