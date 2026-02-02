import React, { useEffect, useState } from 'react';
import '../styles/Admin.css';

function AdminOrders({ setCurrentPage }) {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
      fetch('http://localhost:8080/api/admin/orders', { headers: { 'X-Role': 'ADMIN' } })
      .then(async (res) => {
        if (!res.ok) {
          const t = await res.text();
          throw new Error(t || 'Failed');
        }
        return res.json();
      })
      .then(data => setOrders(data))
      .catch(err => setError(err.message || 'Error'));
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-header-row">
        <h2>Orders</h2>
        <div>
          <button className="btn secondary" onClick={() => setCurrentPage('admin-dashboard')}>Go to Dashboard</button>
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      {!error && orders.length === 0 && <p>No orders yet</p>}
      <div className="card table-card">
        <table className="orders-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.userId}</td>
              <td>₹{typeof o.totalAmount === 'number' ? o.totalAmount.toFixed(2) : o.totalAmount}</td>
              <td>{o.status}</td>
              <td>{o.orderDate ? new Date(o.orderDate).toLocaleString() : '-'}</td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminOrders;
