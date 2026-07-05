import React, { useContext, useState, useCallback } from 'react';
import { TicketContext } from '../context/TicketContext';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { Ticket, CheckCircle, AlertCircle, Clock, CloudUpload, ArrowLeft } from 'lucide-react';
import './Dashboard.css';

const UserDashboard = () => {
  const { tickets, stats, addTicket } = useContext(TicketContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [countryCode, setCountryCode] = useState('+1');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [submitError, setSubmitError] = useState('');

  const onDrop = useCallback(acceptedFiles => {
    setAttachments(prev => [...prev, ...acceptedFiles]);
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'image/jpeg': ['.jpeg', '.jpg'],
      'application/pdf': ['.pdf']
    }
  });

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Open': return <span className="badge badge-open">Open</span>;
      case 'In Progress': return <span className="badge badge-progress">In Progress</span>;
      case 'Closed': return <span className="badge badge-closed">Closed</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    // Convert all attachments to Base64
    const processedAttachments = await Promise.all(
      attachments.map(async (file) => {
        const base64Data = await convertToBase64(file);
        return {
          name: file.name,
          type: file.type,
          data: base64Data
        };
      })
    );

    const result = await addTicket({
      title,
      description,
      mobile: `${countryCode} ${mobile}`,
      fullName: user?.name || 'Current User',
      email,
      attachments: processedAttachments
    });

    if (result.success) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setTitle('');
        setDescription('');
        setMobile('');
        setAttachments([]);
        // Email stays pre-filled
      }, 3000);
    } else {
      setSubmitError(result.message || 'Unable to raise ticket. Please try again.');
    }
  };

  return (
    <div className="dashboard-container animate-fade-in">
      <div className="page-header delay-100" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => { logout(); navigate('/auth'); }}>
          <ArrowLeft size={18} /> Back
        </button>
        <div>
          <h1>User Dashboard</h1>
          <p className="text-secondary">Submit support tickets and track your requests.</p>
        </div>
      </div>

      <div className="grid-2-col delay-200" style={{ gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        {/* Ticket Submission Form */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Raise a Ticket</h2>
          {submitted ? (
            <div className="success-message" style={{ textAlign: 'center', padding: '2rem' }}>
              <CheckCircle size={48} color="var(--success)" style={{ margin: '0 auto 1rem auto' }} />
              <h3>Ticket Submitted!</h3>
              <p>Your request has been sent to the support team.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Mobile Number</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <select 
                    className="input-field" 
                    value={countryCode} 
                    onChange={(e) => setCountryCode(e.target.value)}
                    style={{ width: '120px', flexShrink: 0, cursor: 'pointer' }}
                  >
                    <option value="+1">+1 (US)</option>
                    <option value="+44">+44 (UK)</option>
                    <option value="+91">+91 (IN)</option>
                    <option value="+61">+61 (AU)</option>
                    <option value="+81">+81 (JP)</option>
                    <option value="+49">+49 (DE)</option>
                    <option value="+33">+33 (FR)</option>
                    <option value="+86">+86 (CN)</option>
                    <option value="+55">+55 (BR)</option>
                  </select>
                  <input 
                    type="tel" 
                    className="input-field" 
                    placeholder="Your contact number" 
                    value={mobile} 
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setMobile(value);
                    }} 
                    maxLength="10"
                    required 
                    style={{ flexGrow: 1 }}
                  />
                </div>
              </div>
              <div className="input-group">
                <label>Email ID</label>
                <input type="email" className="input-field" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Issue Title</label>
                <input type="text" className="input-field" placeholder="Brief summary of the issue" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Detailed Description</label>
                <textarea className="input-field" placeholder="Please provide as much detail as possible..." value={description} onChange={(e) => setDescription(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Attachments (Optional)</label>
                <div {...getRootProps()} className={`dropzone ${isDragActive ? 'drag-active' : ''}`} style={{ border: '2px dashed var(--border-color)', borderRadius: '12px', padding: '2rem', textAlign: 'center', cursor: 'pointer', background: 'var(--bg-secondary)' }}>
                  <input {...getInputProps()} />
                  <CloudUpload size={32} style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }} />
                  {attachments.length > 0 ? (
                    <div style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: '500' }}>
                      {attachments.map((file, idx) => (
                        <div key={idx}>{file.name}</div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Drag & drop files here, or click to select (JPG, JPEG, PDF)</p>
                  )}
                </div>
              </div>
              {submitError && (
                <div className="error-message" style={{ marginTop: '1rem', color: 'var(--danger)', fontSize: '0.95rem' }}>
                  {submitError}
                </div>
              )}
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Submit Ticket</button>
            </form>
          )}
        </div>

        {/* Stats & Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div className="stat-card glass-panel">
              <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-primary)' }}><Ticket /></div>
              <div className="stat-info">
                <p>Total Raised</p>
                <h3>{stats.total}</h3>
              </div>
            </div>
            <div className="stat-card glass-panel">
              <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)' }}><AlertCircle /></div>
              <div className="stat-info">
                <p>Open Tickets</p>
                <h3>{stats.open}</h3>
              </div>
            </div>
            <div className="stat-card glass-panel">
              <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--warning)' }}><Clock /></div>
              <div className="stat-info">
                <p>In Progress</p>
                <h3>{stats.inProgress}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default UserDashboard;
