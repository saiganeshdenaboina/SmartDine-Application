import React, { useState } from 'react';
import '../styles/Admin.css';

function AddFood({ setCurrentPage }) {
  const [form, setForm] = useState({ name: '', price: '', category: '', available: true });
  const [msg, setMsg] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg('');
    const payload = { name: form.name, price: parseFloat(form.price), category: form.category, available: form.available };
      fetch('http://localhost:8080/api/admin/foods', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Role': 'ADMIN' },
      body: JSON.stringify(payload)
    }).then(async res => {
      if (!res.ok) {
        const t = await res.text();
        setMsg(t || 'Failed');
        return;
      }
      setMsg('Added successfully');
      setForm({ name: '', price: '', category: '', available: true });
    }).catch(() => setMsg('Network error'));
  };

  return (
    <div className="admin-page">
      <div className="admin-header-row">
        <h2>Add Food Item</h2>
        <div>
          <button className="btn secondary" onClick={() => setCurrentPage('admin-dashboard')}>Go to Dashboard</button>
        </div>
      </div>

      <div className="card">
        <form className="admin-form addfood-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="label">Item Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Margherita Pizza" required />
            </div>

            <div className="form-group">
              <label className="label">Price (INR)</label>
              <input name="price" value={form.price} onChange={handleChange} placeholder="e.g. 199.00" inputMode="decimal" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="label">Category</label>
              <input name="category" value={form.category} onChange={handleChange} placeholder="e.g. Pizza, Desserts" />
            </div>

            <div className="form-group">
              <label className="label">Available</label>
              <div className="toggle-row">
                <label className="switch">
                  <input type="checkbox" name="available" checked={form.available} onChange={handleChange} />
                  <span className="slider" />
                </label>
                <span className="muted">{form.available ? 'Available' : 'Out of stock'}</span>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary">Add Item</button>
            <button type="button" className="btn" onClick={() => setCurrentPage('admin-manage-menu')}>Manage Menu</button>
          </div>
        </form>
        {msg && <div className="info success">{msg}</div>}
      </div>
    </div>
  );
}

export default AddFood;
