import React from 'react';
import '../styles/Navigation.css';

/**
 * Navigation Component
 * Provides navigation between different pages
 * Shows current page and cart item count
 */
function Navigation({ currentPage, setCurrentPage, cartCount }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'menu', label: 'Menu', icon: '🍽️' },
    { id: 'cart', label: 'Cart', icon: '🛒' },
    { id: 'status', label: 'Status', icon: '📦' }
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-button ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => setCurrentPage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {item.id === 'cart' && cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navigation;
