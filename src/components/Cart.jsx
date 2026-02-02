import React from 'react';
import '../styles/Cart.css';

/**
 * Cart Component
 * Displays selected items with quantity controls
 * Shows total price and place order button
 */
function Cart({ cart, setCart, setCurrentPage }) {
  /**
   * Increase quantity of an item
   */
  const increaseQuantity = (itemId) => {
    setCart(cart.map(item =>
      item.id === itemId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  /**
   * Decrease quantity of an item
   * Remove if quantity becomes 0
   */
  const decreaseQuantity = (itemId) => {
    setCart(cart
      .map(item =>
        item.id === itemId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0)
    );
  };

  /**
   * Remove item from cart
   */
  const removeItem = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  /**
   * Calculate total price
   */
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  /**
   * Handle place order
   */
  const handlePlaceOrder = () => {
    if (cart.length > 0) {
      setCurrentPage('status');
    }
  };

  return (
    <div className="cart">
      {/* Header */}
      <div className="cart-header">
        <h2>Your Cart</h2>
        {cart.length > 0 && <span className="item-count">{cart.length} items</span>}
      </div>

      {/* Cart Items */}
      {cart.length > 0 ? (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                {/* Item Info */}
                <div className="item-info">
                  <span className="item-emoji">{item.image}</span>
                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-price">₹{item.price.toFixed(2)} each</p>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="quantity-control">
                  <button
                    className="qty-button"
                    onClick={() => decreaseQuantity(item.id)}
                  >
                    −
                  </button>
                  <span className="qty-display">{item.quantity}</span>
                  <button
                    className="qty-button"
                    onClick={() => increaseQuantity(item.id)}
                  >
                    +
                  </button>
                </div>

                {/* Item Total */}
                <div className="item-total">
                  <span className="subtotal">₹{(item.price * item.quantity).toFixed(2)}</span>
                  <button
                    className="remove-button"
                    onClick={() => removeItem(item.id)}
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{calculateTotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee:</span>
              <span>₹2.50</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%):</span>
              <span>₹{(calculateTotal() * 0.1).toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>₹{(calculateTotal() + 2.50 + (calculateTotal() * 0.1)).toFixed(2)}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="cart-actions">
            <button
              className="secondary-button"
              onClick={() => setCurrentPage('menu')}
            >
              Continue Shopping
            </button>
            <button
              className="primary-button"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>
          </div>
        </>
      ) : (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Start by adding delicious items from our menu</p>
          <button
            className="primary-button"
            onClick={() => setCurrentPage('menu')}
          >
            Browse Menu
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
