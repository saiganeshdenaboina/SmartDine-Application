import React, { useEffect, useState } from 'react';
import '../styles/Admin.css';

function AdminDashboard({ user, setCurrentPage }) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') {
      setError('Access Denied: Admin role required');
      return;
    }

    fetch('http://localhost:8080/api/admin/dashboard', { headers: { 'X-Role': user.role } })
      .then(async (res) => {
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(txt || 'Failed');
        }
        return res.json();
      })
      .then(data => setStats(data))
      .catch(err => setError(err.message || 'Error'));
  }, [user]);

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="subtitle">Overview of sales, orders and menu management</p>
        </div>
        {/* <div className="admin-user">
          <div className="avatar">{user && user.name ? user.name.charAt(0).toUpperCase() : 'A'}</div>
          <div className="user-info">
            <div className="user-name">{user ? user.name : 'Admin'}</div>
            <div className="user-role">{user ? user.role : 'ADMIN'}</div>
          </div>
        </div> */}
      </div>

      {error && <div className="error">{error}</div>}
      {!stats && !error && <div className="loading">Loading dashboard…</div>}

      {stats && (
        <div className="cards-grid">
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-body">
              <div className="stat-title">Total Sales</div>
              <div className="stat-value">₹{stats.totalSales.toFixed(2)}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🧾</div>
            <div className="stat-body">
              <div className="stat-title">Total Orders</div>
              <div className="stat-value">{stats.totalOrders}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🍽️</div>
            <div className="stat-body">
              <div className="stat-title">Food Items</div>
              <div className="stat-value">{stats.totalFoodItems}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-body">
              <div className="stat-title">Today's Orders</div>
              <div className="stat-value">{stats.todayOrders}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div className="stat-body">
              <div className="stat-title">Today's Sales</div>
              <div className="stat-value">₹{stats.todaySales.toFixed(2)}</div>
            </div>
          </div>
        </div>
      )}

      <div className="admin-actions">
        <button className="btn primary" onClick={() => setCurrentPage('admin-add-food')}>Add Food</button>
        <button className="btn" onClick={() => setCurrentPage('admin-manage-menu')}>Manage Menu</button>
        <button className="btn" onClick={() => setCurrentPage('admin-orders')}>View Orders</button>
      </div>
    </div>
  );
}

export default AdminDashboard;
