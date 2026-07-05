import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Briefcase, Camera, Save, CheckCircle } from 'lucide-react';
import './Dashboard.css';

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: user.name,
    role: user.role,
    email: user.email,
    avatarUrl: user.avatarUrl
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="dashboard-container animate-fade-in">
      <div className="page-header delay-100">
        <h1>User Profile</h1>
        <p className="text-secondary">Manage your personal information and application settings.</p>
      </div>

      <div className="grid-2-col delay-200" style={{ gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        
        {/* Avatar & Summary Card */}
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 1.5rem auto' }}>
            {formData.avatarUrl ? (
              <img src={formData.avatarUrl} alt="Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--border-color)' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--bg-secondary)', border: '4px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={64} color="var(--text-secondary)" />
              </div>
            )}
            <button className="btn" style={{ position: 'absolute', bottom: 0, right: 0, padding: '0.5rem', borderRadius: '50%', background: 'var(--accent-primary)', color: 'white' }}>
              <Camera size={16} />
            </button>
          </div>
          <h2>{user.name}</h2>
          <p className="text-secondary" style={{ marginBottom: '1rem' }}>{user.role}</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <Mail size={16} />
            <span>{user.email}</span>
          </div>
        </div>

        {/* Edit Form */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Edit Details</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input type="text" name="name" className="input-field" style={{ width: '100%', paddingLeft: '3rem' }} value={formData.name} onChange={handleChange} required />
              </div>
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input type="email" name="email" className="input-field" style={{ width: '100%', paddingLeft: '3rem' }} value={formData.email} onChange={handleChange} required />
              </div>
            </div>

            <div className="input-group">
              <label>Job Role</label>
              <div style={{ position: 'relative' }}>
                <Briefcase size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input type="text" name="role" className="input-field" style={{ width: '100%', paddingLeft: '3rem' }} value={formData.role} onChange={handleChange} required />
              </div>
            </div>

            <div className="input-group">
              <label>Avatar Image URL</label>
              <div style={{ position: 'relative' }}>
                <Camera size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input type="url" name="avatarUrl" className="input-field" style={{ width: '100%', paddingLeft: '3rem' }} value={formData.avatarUrl} onChange={handleChange} placeholder="https://example.com/avatar.jpg" />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Leave blank to use default icon. This will update dynamically across the site.</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
              <button type="submit" className="btn btn-primary">
                <Save size={18} />
                Save Changes
              </button>
              
              {saved && (
                <span className="animate-fade-in" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: 500 }}>
                  <CheckCircle size={18} />
                  Profile updated!
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
