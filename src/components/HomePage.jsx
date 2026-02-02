import React, { useState } from 'react';
import '../styles/Home.css';

/**
 * Home Page Component
 * Premium hero section with CTA and feature highlights
 */
function HomePage({ setCurrentPage, user }) {
  const features = [
    {
      icon: '⚡',
      title: 'Fast Delivery',
      description: '30-45 minutes average delivery time'
    },
    {
      icon: '👨‍🍳',
      title: 'Expert Chefs',
      description: 'Award-winning culinary team'
    },
    {
      icon: '🌟',
      title: 'Premium Quality',
      description: 'Fresh ingredients, authentic recipes'
    },
    {
      icon: '🍽️',
      title: 'Diverse Menu',
      description: 'Cuisine for every taste and preference'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-heading">Fresh Food. Simple Ordering.</h1>
          <p className="hero-subheading">Order delicious meals easily from our premium hotel restaurant</p>
          
          <button 
            className="hero-cta"
            onClick={() => setCurrentPage('menu')}
          >
            View Menu
          </button>

          {user && (
            <p className="welcome-message">Welcome back, {user.name}! 👋</p>
          )}
        </div>

        <div className="hero-illustration">
          <div className="illustration">🍽️</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Order?</h2>
        <p>Browse our delicious menu and place your order now</p>
        <button 
          className="cta-button-secondary"
          onClick={() => setCurrentPage('menu')}
        >
          Start Ordering →
        </button>
      </section>
    </div>
  );
}

export default HomePage;
