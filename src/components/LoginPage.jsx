import React, { useState } from 'react';
import '../styles/Login.css';

/**
 * Login Page Component
 * Professional centered login form
 */
function LoginPage({ setCurrentPage, setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Call backend login
    setLoading(true);
      fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
      .then(async (res) => {
        if (!res.ok) {
          const txt = await res.text();
          setLoading(false);
          setError(txt || 'Login failed');
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data) {
          setLoading(false);
          setUser(data);
          if (data.role === 'ADMIN') {
            setCurrentPage('admin-dashboard');
          } else {
            setCurrentPage('home');
          }
        }
      })
      .catch((err) => {
        setLoading(false);
        setError('Network error: ' + err.message);
      });
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Sign in to your account to continue</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={loading}
            />
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={loading}
            />
          </div>

          {/* Error Message */}
          {error && <div className="error-message">{error}</div>}

          {/* Submit Button */}
          <button 
            type="submit" 
            className="auth-submit-button"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Link to Signup */}
        <div className="auth-footer">
          <p>Don't have an account? 
            <button 
              className="auth-link"
              onClick={() => setCurrentPage('signup')}
            >
              Sign Up
            </button>
          </p>
        </div>

        {/* Demo Credentials */}
        <div className="demo-info">
          <p><strong>Demo Credentials:</strong></p>
          <p>Email: demo@example.com</p>
          <p>Password: password123</p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
