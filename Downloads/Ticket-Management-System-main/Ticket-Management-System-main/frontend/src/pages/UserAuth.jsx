import React, { useContext, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Lock, UserPlus, LogIn } from 'lucide-react';
import './Dashboard.css';

const UserAuth = () => {
  const { isLoggedIn, user, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  if (isLoggedIn) {
    return <Navigate to={user.role === 'Support' ? '/support-dashboard' : '/user-dashboard'} replace />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please enter both email and password.');
      return;
    }

    if (mode === 'signup') {
      if (!formData.fullName) {
        setError('Please enter your full name.');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      login({ role: 'User', name: formData.fullName, email: formData.email });
      navigate('/user-dashboard');
      return;
    }

    login({ role: 'User', name: 'Demo User', email: formData.email });
    navigate('/user-dashboard');
  };

  return (
    <div className="auth-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', width: '100vw', padding: '2rem', background: 'var(--bg-primary)' }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '480px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ width: '64px', height: '64px', margin: '0 auto 1rem auto', borderRadius: '16px', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <Lock size={32} />
          </div>
          <h1 style={{ marginBottom: '0.5rem' }}>User Sign In</h1>
          <p className="text-secondary">Choose Login or Sign Up to continue to your ticket dashboard.</p>
        </div>

        <div className="tab-switcher" style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <button
            type="button"
            className={`btn ${mode === 'login' ? 'btn-primary' : 'btn btn-outline'}`}
            style={{ flex: 1 }}
            onClick={() => { setMode('login'); setError(''); }}
          >
            <LogIn size={16} style={{ marginRight: '0.5rem' }} /> Login
          </button>
          <button
            type="button"
            className={`btn ${mode === 'signup' ? 'btn-primary' : 'btn btn-outline'}`}
            style={{ flex: 1 }}
            onClick={() => { setMode('signup'); setError(''); }}
          >
            <UserPlus size={16} style={{ marginRight: '0.5rem' }} /> Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
          {mode === 'signup' && (
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                className="input-field"
                placeholder="Jane Doe"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="input-group">
            <label>Email address</label>
            <input
              type="email"
              name="email"
              className="input-field"
              placeholder="jane@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="input-field"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {mode === 'signup' && (
            <div className="input-group">
              <label>Confirm password</label>
              <input
                type="password"
                name="confirmPassword"
                className="input-field"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          )}

          {error && <p style={{ color: 'var(--danger)', margin: 0, fontSize: '0.95rem' }}>{error}</p>}

          <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '0.85rem' }}>
            {mode === 'login' ? 'Login as User' : 'Create Account'}
          </button>
        </form>

      </div>
    </div>
  );
};

export default UserAuth;
