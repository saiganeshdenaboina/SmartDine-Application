import React from 'react';
import '../styles/OrdersPage.css';

/**
 * Orders Page Component
 * Show order history and current orders
 */
function OrdersPage({ user }) {
  const [orders] = React.useState([
    {
      id: 'ORD-001',
      date: '2025-01-28',
      time: '2:30 PM',
      items: 3,
      total: 45.99,
      status: 'Delivered',
      items_list: ['Caesar Salad', 'Grilled Chicken', 'Chocolate Cake']
    },
    {
      id: 'ORD-002',
      date: '2025-01-27',
      time: '7:15 PM',
      items: 2,
      total: 32.50,
      status: 'Delivered',
      items_list: ['Margherita Pizza', 'Orange Juice']
    },
    {
      id: 'ORD-003',
      date: '2025-01-26',
      time: '12:45 PM',
      items: 4,
      total: 58.75,
      status: 'Delivered',
      items_list: ['Beef Burger', 'Fish & Chips', 'Garlic Bread', 'Tiramisu']
    }
  ]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'status-delivered';
      case 'Preparing': return 'status-preparing';
      case 'Out for Delivery': return 'status-delivery';
      default: return 'status-pending';
    }
  };

  if (!user) {
    return (
      <div className="orders-page">
        <div className="login-prompt">
          <h2>Sign in to view your orders</h2>
          <p>Your order history will appear here once you place orders</p>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>Your Orders</h1>
        <p>View and track your order history</p>
      </div>

      {orders.length > 0 ? (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-id-section">
                  <span className="order-id">{order.id}</span>
                  <span className={`order-status ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-date-section">
                  <p className="order-date">{order.date} at {order.time}</p>
                </div>
              </div>

              <div className="order-items">
                <h4>Items ordered:</h4>
                <ul>
                  {order.items_list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="order-footer">
                <div className="order-meta">
                  <span className="item-count">{order.items} items</span>
                  <span className="order-total">₹{order.total.toFixed(2)}</span>
                </div>
                {order.status === 'Delivered' && (
                  <button className="order-detail-button">View Details</button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-orders">
          <p>No orders yet. Start ordering now!</p>
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
