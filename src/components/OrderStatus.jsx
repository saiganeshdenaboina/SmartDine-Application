import React, { useState, useEffect } from 'react';
import '../styles/OrderStatus.css';

/**
 * OrderStatus Component
 * Shows order confirmation and preparation status
 */
function OrderStatus({ cart, setCurrentPage, setCart }) {
  // Order details
  const orderId = Math.floor(Math.random() * 100000) + 1000;
  const estimatedTime = 35; // minutes
  
  const [status, setStatus] = useState('confirmed');
  const [preparingTime, setPreparingTime] = useState(0);

  /**
   * Simulate order status progression
   * Confirmed -> Preparing -> Ready
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      if (status === 'confirmed') {
        setStatus('preparing');
      } else if (status === 'preparing' && preparingTime > estimatedTime - 5) {
        setStatus('ready');
      } else if (status === 'preparing') {
        setPreparingTime(prev => prev + 1);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [status, preparingTime, estimatedTime]);

  /**
   * Get status display info
   */
  const getStatusInfo = () => {
    switch (status) {
      case 'confirmed':
        return {
          icon: '✓',
          title: 'Order Confirmed',
          message: 'Your order has been received and confirmed'
        };
      case 'preparing':
        return {
          icon: '👨‍🍳',
          title: 'Preparing Your Order',
          message: 'Our chefs are preparing your delicious meal'
        };
      case 'ready':
        return {
          icon: '🎉',
          title: 'Order Ready',
          message: 'Your order is ready for delivery'
        };
      default:
        return {};
    }
  };

  const statusInfo = getStatusInfo();

  /**
   * Calculate total
   */
  const calculateTotal = () => {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const delivery = 2.50;
    const tax = subtotal * 0.1;
    return subtotal + delivery + tax;
  };

  /**
   * Handle start new order
   */
  const handleNewOrder = () => {
    setCart([]);
    setCurrentPage('home');
  };

  return (
    <div className="order-status">
      {/* Status Card */}
      <div className="status-card">
        <div className={`status-icon ${status}`}>
          {statusInfo.icon}
        </div>
        <h2>{statusInfo.title}</h2>
        <p className="status-message">{statusInfo.message}</p>

        {/* Order ID */}
        <div className="order-id-section">
          <label>Order ID</label>
          <div className="order-id">#{orderId}</div>
        </div>

        {/* Progress Indicator */}
        <div className="progress-section">
          <h3>Order Progress</h3>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: status === 'confirmed' ? '33%' : status === 'preparing' ? '66%' : '100%'
              }}
            ></div>
          </div>
          <div className="progress-labels">
            <span className={`progress-label ${status === 'confirmed' || status === 'preparing' || status === 'ready' ? 'active' : ''}`}>
              Confirmed
            </span>
            <span className={`progress-label ${status === 'preparing' || status === 'ready' ? 'active' : ''}`}>
              Preparing
            </span>
            <span className={`progress-label ${status === 'ready' ? 'active' : ''}`}>
              Ready
            </span>
          </div>
        </div>

        {/* Estimated Time */}
        <div className="time-section">
          <h3>Estimated Preparation Time</h3>
          <div className="time-display">
            {status === 'confirmed' ? (
              <span>{estimatedTime} minutes</span>
            ) : status === 'preparing' ? (
              <span>{Math.max(0, estimatedTime - preparingTime)} minutes remaining</span>
            ) : (
              <span>Complete!</span>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="order-summary-section">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total Amount:</span>
            <span>₹{calculateTotal().toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="status-actions">
          {status === 'ready' ? (
            <>
              <button className="primary-button" onClick={handleNewOrder}>
                Place Another Order
              </button>
              <button className="secondary-button" onClick={() => setCurrentPage('home')}>
                Back to Home
              </button>
            </>
          ) : (
            <button className="secondary-button" onClick={() => setCurrentPage('home')}>
              Back to Home
            </button>
          )}
        </div>
      </div>

      {/* Additional Info */}
      <div className="status-info-footer">
        <p>📱 You will receive a notification when your order is ready</p>
        <p>🚚 Estimated delivery time: 45 minutes from order placement</p>
      </div>
    </div>
  );
}

export default OrderStatus;
