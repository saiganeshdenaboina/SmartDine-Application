import React from 'react';
import '../styles/Contact.css';

function ContactPage({ setCurrentPage }) {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p className="contact-intro">We're here to help — reach out anytime.</p>

        <div className="contact-details">
          <div className="contact-card">
            <h3>Customer Support</h3>
            <p>Phone: +1 (555) 123-4567</p>
            <p>Email: support@smartdine.com</p>
          </div>
          <div className="contact-card">
            <h3>Location</h3>
            <p>123 Luxury Ave, Suite 100</p>
            <p>Cityville, ST 12345</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setCurrentPage('home'); }}>
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" required />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="How can we help?" required />
          </label>
          <div className="form-actions">
            <button type="submit" className="submit-button">Send Message</button>
            <button type="button" className="back-button" onClick={() => setCurrentPage('home')}>Back</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;
