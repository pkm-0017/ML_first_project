import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Headphones, UserCircle, LogOut, Shield } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-icon">TMS</div>
      <h2>Ticket Management System</h2>
      </div>
      
      <nav className="sidebar-nav">
        {user.role === 'User' && (
          <div className="nav-section">
            <p className="nav-label">USER</p>
            <NavLink to="/user-dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={20} />
              <span>User Dashboard</span>
            </NavLink>
          </div>
        )}

        {user.role === 'Support' && (
          <div className="nav-section">
            <p className="nav-label">SUPPORT TEAM</p>
            <NavLink to="/support-dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Headphones size={20} />
              <span>Support Portal</span>
            </NavLink>
          </div>
        )}

        {user.role === 'Admin' && (
          <div className="nav-section">
            <p className="nav-label">ADMINISTRATION</p>
            <NavLink to="/admin-dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Shield size={20} />
              <span>Admin Dashboard</span>
            </NavLink>
          </div>
        )}
      </nav>

      <div className="sidebar-footer" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <NavLink to="/profile" className={({ isActive }) => `user-profile-btn ${isActive ? 'active' : ''}`}>
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt="Avatar" className="sidebar-avatar" />
          ) : (
            <UserCircle size={32} />
          )}
          <div className="user-details">
            <p className="user-name">{user.name}</p>
            <p className="user-role">{user.role}</p>
          </div>
        </NavLink>
        <button onClick={logout} className="btn btn-outline" style={{ border: 'none', color: 'var(--danger)', justifyContent: 'flex-start', padding: '0.5rem 1rem' }}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
