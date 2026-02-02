import React from 'react';
import '../styles/Header.css';

/**
 * Header/Navigation Component
 * Premium sticky navbar with logo, navigation, and auth buttons
 * Responsive design for all screen sizes
 */
function Header({ currentPage, setCurrentPage, user, setUser }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Navigation items
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'cart', label: 'Cart' },
    { id: 'orders', label: 'Orders' },
    { id: 'contact', label: 'Contact' }
  ];

  // Conditionally show admin nav when user is admin
  const adminNav = user && user.role === 'ADMIN' ? { id: 'admin-dashboard', label: 'Admin' } : null;

  // Handle logout
  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  // Handle navigation
  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo">🏨</div>
          <div className="hotel-info">
            <h1 className="hotel-name">SmartDine</h1>
            <p className="tagline">Smart Dining</p>
          </div>
        </div>

        {/* Navigation Links - Desktop */}
        <nav className="nav-links desktop-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          {adminNav && (
            <button
              key={adminNav.id}
              className={`nav-link ${currentPage === adminNav.id ? 'active' : ''}`}
              onClick={() => handleNavClick(adminNav.id)}
            >
              {adminNav.label}
            </button>
          )}
        </nav>

        {/* Auth Section */}
        <div className="auth-section">
          {user ? (
            <>
              <div className="user-info">
                <span className="user-name">{user.name}</span>
              </div>
              <button 
                className="auth-button logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button 
                className="auth-button login-button"
                onClick={() => setCurrentPage('login')}
              >
                Login
              </button>
              <button 
                className="auth-button signup-button"
                onClick={() => setCurrentPage('signup')}
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <nav className="mobile-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`mobile-nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          {adminNav && (
            <button
              className={`mobile-nav-link ${currentPage === adminNav.id ? 'active' : ''}`}
              onClick={() => handleNavClick(adminNav.id)}
            >
              {adminNav.label}
            </button>
          )}
          {!user && (
            <>
              <button 
                className="mobile-auth-button login-button"
                onClick={() => handleNavClick('login')}
              >
                Login
              </button>
              <button 
                className="mobile-auth-button signup-button"
                onClick={() => handleNavClick('signup')}
              >
                Sign Up
              </button>
            </>
          )}
        </nav>
      )}
    </header>
  );
}

export default Header;
