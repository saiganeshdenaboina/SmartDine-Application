import React, { useState } from 'react';
import './styles/App.css';
import Header from './components/Header';
import HomePage from './components/HomePage';
import Menu from './components/Menu';
import Cart from './components/Cart';
import OrderStatus from './components/OrderStatus';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import OrdersPage from './components/OrdersPage';
import ContactPage from './components/ContactPage';
import AdminDashboard from './admin/AdminDashboard';
import AddFood from './admin/AddFood';
import ManageMenu from './admin/ManageMenu';
import AdminOrders from './admin/AdminOrders';

/**
 * Main App Component
 * Manages app state, user authentication, and page routing
 * Clean, professional structure with basic state management
 */
function App() {
  // State for current page
  const [currentPage, setCurrentPage] = useState('home');
  
  // State for shopping cart
  const [cart, setCart] = useState([]);

  // State for user authentication
  const [user, setUser] = useState(null);

  /**
   * Render current page based on state
   * Routes between different pages/components
   */
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} user={user} />;
      case 'menu':
        return <Menu cart={cart} setCart={setCart} />;
      case 'cart':
        return <Cart cart={cart} setCart={setCart} setCurrentPage={setCurrentPage} />;
      case 'status':
        return <OrderStatus cart={cart} setCurrentPage={setCurrentPage} setCart={setCart} />;
      case 'login':
        return <LoginPage setCurrentPage={setCurrentPage} setUser={setUser} />;
      case 'signup':
        return <SignupPage setCurrentPage={setCurrentPage} setUser={setUser} />;
      case 'orders':
        return <OrdersPage user={user} />;
      case 'contact':
        return <ContactPage setCurrentPage={setCurrentPage} />;
      case 'admin-dashboard':
        return <AdminDashboard user={user} setCurrentPage={setCurrentPage} />;
      case 'admin-add-food':
        return <AddFood setCurrentPage={setCurrentPage} />;
      case 'admin-manage-menu':
        return <ManageMenu setCurrentPage={setCurrentPage} />;
      case 'admin-orders':
        return <AdminOrders setCurrentPage={setCurrentPage} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} user={user} />;
    }
  };

  return (
    <div className="app">
      {/* Premium Header/Navigation */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        user={user}
        setUser={setUser}
      />

      {/* Main Content */}
      <main className="app-main">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            <p>Premium hotel ordering system for fresh food delivery</p>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📞 +1 (555) 123-4567</p>
            <p>📧 info@smartdine.com</p>
          </div>
          <div className="footer-section">
            <h4>Hours</h4>
            <p>Mon - Sun: 6:00 AM - 11:00 PM</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 SmartDine. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
