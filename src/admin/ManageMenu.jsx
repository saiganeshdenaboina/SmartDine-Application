import React, { useEffect, useState } from 'react';
import '../styles/Admin.css';

function ManageMenu({ setCurrentPage }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  const load = () => {
    setError('');
      fetch('http://localhost:8080/api/admin/foods', { headers: { 'X-Role': 'ADMIN' } })
      .then(async (res) => {
        if (!res.ok) {
          const t = await res.text();
          throw new Error(t || 'Failed');
        }
        return res.json();
      })
      .then(data => setItems(data))
      .catch(err => setError(err.message || 'Error'));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = (id) => {
      fetch(`http://localhost:8080/api/admin/foods/${id}`, { method: 'DELETE', headers: { 'X-Role': 'ADMIN' } })
      .then(res => {
        if (!res.ok) {
          return res.text().then(t => { throw new Error(t || 'Failed'); });
        }
        load();
      }).catch(err => setError(err.message || 'Error'));
  };

  return (
    <div className="admin-page">
      <div className="admin-header-row">
        <h2>Manage Menu</h2>
        <div>
          <button className="btn secondary" onClick={() => setCurrentPage('admin-dashboard')}>Go to Dashboard</button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="admin-list card">
        {items.length === 0 && <p className="muted">No menu items found.</p>}

        <ul className="admin-menu-list">
          {items.map(it => (
            <li key={it.id} className="manage-item">
              <div className="manage-left">
                <div className="manage-name">{it.name}</div>
                <div className="manage-meta">₹{it.price.toFixed(2)} <span className="muted">• {it.category || 'Uncategorized'}</span></div>
              </div>
              <div className="manage-actions">
                <button className="btn ghost" onClick={() => handleDelete(it.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ManageMenu;
