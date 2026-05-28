import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, AlertCircle, CheckCircle, Info } from 'lucide-react';

export default function Contact() {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'web-dev',
    message: '',
    mathAnswer: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Math challenge state
  const mathChallenge = { q: 'What is 4 + 5?', a: 9 };
  const maxMessageChars = 600;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Clear error on input
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full name is required.';
    
    if (!formData.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required.';
    } else if (!/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s./0-9]*$/.test(formData.phone)) {
      errors.phone = 'Please enter a valid phone number.';
    }

    if (!formData.message.trim()) {
      errors.message = 'Please type a project description message.';
    } else if (formData.message.length > maxMessageChars) {
      errors.message = `Message cannot exceed ${maxMessageChars} characters.`;
    }

    if (!formData.mathAnswer.trim()) {
      errors.mathAnswer = 'Anti-spam challenge is required.';
    } else if (parseInt(formData.mathAnswer) !== mathChallenge.a) {
      errors.mathAnswer = 'Incorrect answer. Please try again.';
    }

    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Submit form
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'web-dev',
        message: '',
        mathAnswer: ''
      });
    }, 2000);
  };

  return (
    <div className="contact-page">
      {/* Hero Header */}
      <section className="contact-hero-section section">
        <div className="container animate-scroll">
          <span className="badge">Get in Touch</span>
          <h1 className="contact-title">
            Contact <span className="gradient-text">Our Engineers</span>
          </h1>
          <p className="contact-subtitle">
            Have a project scope or operational bottleneck? Fill out the inquiry form to start a technical consultation.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="contact-form-section section bg-accent-glow">
        <div className="container grid-2 animate-scroll">
          
          {/* Form Side */}
          <div className="contact-form-panel glass-card">
            {submitSuccess ? (
              <div className="form-success-view">
                <CheckCircle className="success-icon text-primary" size={64} />
                <h3>Inquiry Successfully Submitted!</h3>
                <p>
                  Thank you for reaching out to VoidEx. A simulated email notification has been sent to our administrator inbox. Our team will review your project requirements and respond within 24 business hours.
                </p>
                <button className="btn btn-secondary mt-2" onClick={() => setSubmitSuccess(false)}>
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="inquiry-form">
                <h3 className="form-heading">Project Inquiry Form</h3>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.name ? 'error' : ''}`}
                    placeholder="John Doe"
                    disabled={isSubmitting}
                  />
                  {formErrors.name && <span className="form-error"><AlertCircle size={12} /> {formErrors.name}</span>}
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.email ? 'error' : ''}`}
                      placeholder="john@example.com"
                      disabled={isSubmitting}
                    />
                    {formErrors.email && <span className="form-error"><AlertCircle size={12} /> {formErrors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number</label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.phone ? 'error' : ''}`}
                      placeholder="+1 (555) 0199"
                      disabled={isSubmitting}
                    />
                    {formErrors.phone && <span className="form-error"><AlertCircle size={12} /> {formErrors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="service">Service Required</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="form-select"
                    disabled={isSubmitting}
                  >
                    <option value="web-dev">Website Development</option>
                    <option value="wordpress">WordPress theme/plugin solutions</option>
                    <option value="ecommerce">eCommerce platforms</option>
                    <option value="custom-apps">Custom Web Applications</option>
                    <option value="other">Other consultation</option>
                  </select>
                </div>

                <div className="form-group">
                  <div className="label-with-counter">
                    <label className="form-label" htmlFor="message">Project Scope Message</label>
                    <span className="char-counter">
                      {formData.message.length}/{maxMessageChars}
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`form-textarea ${formErrors.message ? 'error' : ''}`}
                    rows="4"
                    placeholder="Please explain your project details or software goals..."
                    disabled={isSubmitting}
                  ></textarea>
                  {formErrors.message && <span className="form-error"><AlertCircle size={12} /> {formErrors.message}</span>}
                </div>

                {/* Mathematical Spam check */}
                <div className="form-group anti-spam-group">
                  <label className="form-label" htmlFor="mathAnswer">
                    Anti-Spam Verification: {mathChallenge.q}
                  </label>
                  <input
                    type="number"
                    id="mathAnswer"
                    name="mathAnswer"
                    value={formData.mathAnswer}
                    onChange={handleInputChange}
                    className={`form-input math-input ${formErrors.mathAnswer ? 'error' : ''}`}
                    placeholder="Enter sum"
                    disabled={isSubmitting}
                  />
                  {formErrors.mathAnswer && <span className="form-error"><AlertCircle size={12} /> {formErrors.mathAnswer}</span>}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-full submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span> Sending inquiry...
                    </>
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Details Sidebar / Map Side */}
          <div className="contact-details-panel">
            <div className="glass-card details-info-card">
              <h3>Office Contacts</h3>
              
              <div className="contact-meta-list">
                <div className="contact-meta-item">
                  <div className="icon-box text-primary"><MapPin size={20} /></div>
                  <div>
                    <h4>Headquarters</h4>
                    <p>101 Innovation Hub, Tech City, NY 10001</p>
                  </div>
                </div>

                <div className="contact-meta-item">
                  <div className="icon-box text-primary"><Mail size={20} /></div>
                  <div>
                    <h4>Email Address</h4>
                    <p><a href="mailto:info@voidex.com">info@voidex.com</a></p>
                  </div>
                </div>

                <div className="contact-meta-item">
                  <div className="icon-box text-primary"><Phone size={20} /></div>
                  <div>
                    <h4>Phone Line</h4>
                    <p><a href="tel:+15550199">+1 (555) 0199</a></p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Call out */}
              <div className="whatsapp-callout-box glass-panel">
                <MessageSquare className="wa-icon text-green" size={24} />
                <div>
                  <h4>Prefer Instant Messaging?</h4>
                  <p>Speak directly to our project manager on WhatsApp for scoping templates.</p>
                  <a 
                    href="https://wa.me/15550199?text=Hello%20VoidEx,%20I'd%20like%20to%20chat%20about%20a%20development%20project." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm mt-1"
                  >
                    Open WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>

            {/* Stylized vector map representing head office location */}
            <div className="glass-card styled-map-card">
              <div className="map-header">
                <span className="map-title"><Info size={14} /> Location Node Map</span>
              </div>
              <div className="map-body-vector">
                <svg viewBox="0 0 400 200" className="vector-svg-map">
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(255,255,255,0.02)" />
                  <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(255,255,255,0.02)" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(255,255,255,0.02)" />
                  <line x1="100" y1="0" x2="100" y2="200" stroke="rgba(255,255,255,0.02)" />
                  <line x1="200" y1="0" x2="200" y2="200" stroke="rgba(255,255,255,0.02)" />
                  <line x1="300" y1="0" x2="300" y2="200" stroke="rgba(255,255,255,0.02)" />

                  {/* Network paths */}
                  <path d="M120,60 L200,100 L300,50 L200,150 Z" stroke="rgba(0, 245, 212, 0.15)" strokeWidth="1" strokeDasharray="3,3" fill="none" />
                  
                  {/* Server Nodes */}
                  <circle cx="120" cy="60" r="4" fill="var(--color-secondary)" />
                  <circle cx="300" cy="50" r="4" fill="var(--color-secondary)" />
                  <circle cx="200" cy="150" r="4" fill="var(--color-secondary)" />

                  {/* HQ Node */}
                  <circle cx="200" cy="100" r="8" fill="var(--color-primary)" className="hq-pulsing-node" />
                  <circle cx="200" cy="100" r="14" fill="none" stroke="var(--color-primary)" strokeWidth="1" className="hq-pulse-ring" />
                  
                  {/* Text labels */}
                  <text x="200" y="85" fill="var(--text-primary)" fontSize="10" textAnchor="middle" fontWeight="bold">New York HQ</text>
                  <text x="120" y="50" fill="var(--text-secondary)" fontSize="8" textAnchor="middle">Node 01</text>
                  <text x="300" y="40" fill="var(--text-secondary)" fontSize="8" textAnchor="middle">Node 02</text>
                  <text x="200" y="165" fill="var(--text-secondary)" fontSize="8" textAnchor="middle">Node 03</text>
                </svg>
                <div className="map-footer-label">
                  <p>HQ Location: **New York City** - Node connection ping active.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
