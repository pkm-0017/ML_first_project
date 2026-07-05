import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Headphones, ShieldAlert, Lock } from 'lucide-react';
import './Dashboard.css';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showSupportAuth, setShowSupportAuth] = useState(false);
  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (role) => {
    if (role === 'User') {
      navigate('/auth');
      return;
    }

    if (role === 'Support' && !showSupportAuth) {
      setShowSupportAuth(true);
      return;
    }

    if (role === 'Support' && showSupportAuth) {
      if (password !== 'support123') {
        setError('Invalid Password.');
        return;
      }
    }

    if (role === 'Admin' && !showAdminAuth) {
      setShowAdminAuth(true);
      return;
    }

    if (role === 'Admin' && showAdminAuth) {
      if (password !== 'admin123') {
        setError('Invalid Password.');
        return;
      }
    }

    login({ role });
    if (role === 'Support') {
      navigate('/support-dashboard');
    } else {
      navigate('/support-dashboard');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', width: '100%', background: 'var(--bg-primary)', padding: '2rem' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ width: '64px', height: '64px', background: 'var(--accent-primary)', color: 'white', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', margin: '0 auto 1rem auto', boxShadow: '0 10px 25px rgba(99, 102, 241, 0.4)' }}>
          TMS
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Ticket Management System</h1>
        <p className="text-secondary" style={{ fontSize: '1.1rem' }}>Select your role to enter the system</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '1000px' }}>
        
        {/* User Role Card */}
        <div className="glass-panel animate-fade-in delay-100" style={{ width: '300px', padding: '2.5rem 2rem', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }} onClick={() => handleLogin('User')} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <User size={40} />
          </div>
          <h2 style={{ marginBottom: '1rem' }}>User Login</h2>
          <p className="text-secondary" style={{ marginBottom: '2rem', fontSize: '0.9rem' }}>Submit tickets, track your requests, and communicate with support.</p>
          <button className="btn btn-primary" style={{ width: '100%' }}>Login as User</button>
        </div>

        {/* Support Role Card */}
        <div className="glass-panel animate-fade-in delay-200" style={{ width: '300px', padding: '2.5rem 2rem', textAlign: 'center', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            {showSupportAuth ? <Lock size={40} /> : <Headphones size={40} />}
          </div>
          <h2 style={{ marginBottom: '1rem' }}>Support Agent</h2>
          <p className="text-secondary" style={{ marginBottom: '2rem', fontSize: '0.9rem' }}>View the global ticket queue, resolve issues, and view analytics.</p>
          
          {showSupportAuth ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <input type="password" placeholder="Enter Password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} className="input-field" autoFocus style={{ textAlign: 'center' }} />
              {error && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', fontWeight: 500 }}>{error}</span>}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button className="btn btn-outline" style={{ flex: 1, padding: '0.6rem' }} onClick={() => { setShowSupportAuth(false); setError(''); setPassword(''); }}>Cancel</button>
                <button className="btn btn-primary" style={{ flex: 1, padding: '0.6rem', background: 'linear-gradient(135deg, var(--success), #059669)' }} onClick={() => handleLogin('Support')}>Enter</button>
              </div>
            </div>
          ) : (
            <button className="btn btn-primary" style={{ width: '100%', background: 'linear-gradient(135deg, var(--success), #059669)', boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.39)' }} onClick={() => handleLogin('Support')}>Login as Support</button>
          )}
        </div>

        {/* Admin Role Card */}
        <div className="glass-panel animate-fade-in delay-300" style={{ width: '300px', padding: '2.5rem 2rem', textAlign: 'center', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            {showAdminAuth ? <Lock size={40} /> : <ShieldAlert size={40} />}
          </div>
          <h2 style={{ marginBottom: '1rem' }}>System Admin</h2>
          <p className="text-secondary" style={{ marginBottom: '2rem', fontSize: '0.9rem' }}>Full access to user dashboards, support portals, and system settings.</p>
          
          {showAdminAuth ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <input type="password" placeholder="Enter Password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} className="input-field" autoFocus style={{ textAlign: 'center' }} />
              {error && <span style={{ color: 'var(--danger)', fontSize: '0.8rem', fontWeight: 500 }}>{error}</span>}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button className="btn btn-outline" style={{ flex: 1, padding: '0.6rem' }} onClick={() => { setShowAdminAuth(false); setError(''); setPassword(''); }}>Cancel</button>
                <button className="btn btn-primary" style={{ flex: 1, padding: '0.6rem', background: 'linear-gradient(135deg, var(--danger), #b91c1c)' }} onClick={() => handleLogin('Admin')}>Enter</button>
              </div>
            </div>
          ) : (
            <button className="btn btn-primary" style={{ width: '100%', background: 'linear-gradient(135deg, var(--danger), #b91c1c)', boxShadow: '0 4px 14px 0 rgba(239, 68, 68, 0.39)' }} onClick={() => handleLogin('Admin')}>Login as Admin</button>
          )}
        </div>

      </div>
    </div>
  );
};

export default Login;
