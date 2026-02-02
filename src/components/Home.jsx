import React from 'react';
import '../styles/Home.css';
import { hotelInfo } from '../data/mockData';

/**
 * Home Component
 * Landing page showing hotel welcome message and call-to-action
 */
function Home({ setCurrentPage }) {
  return (
    <div className="home">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hotel-header">
          <h1 className="hotel-name">{hotelInfo.name}</h1>
          <p className="hotel-tagline">{hotelInfo.tagline}</p>
        </div>

        {/* Main Call-to-Action */}
        <button 
          className="cta-button"
          onClick={() => setCurrentPage('menu')}
        >
          Order Now
        </button>

        {/* Hotel Contact Info */}
        <div className="hotel-info-section">
          <div className="info-card">
            <span className="info-icon">📞</span>
            <p>{hotelInfo.phone}</p>
          </div>
          <div className="info-card">
            <span className="info-icon">🕐</span>
            <p>{hotelInfo.hours}</p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2>Why Order From Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">⚡</span>
            <h3>Quick Delivery</h3>
            <p>30-45 minutes average delivery time</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">👨‍🍳</span>
            <h3>Expert Chefs</h3>
            <p>Prepared by our award-winning kitchen team</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🌟</span>
            <h3>Premium Quality</h3>
            <p>Fresh ingredients and authentic recipes</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">😋</span>
            <h3>Delicious</h3>
            <p>Carefully crafted menus for every taste</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
