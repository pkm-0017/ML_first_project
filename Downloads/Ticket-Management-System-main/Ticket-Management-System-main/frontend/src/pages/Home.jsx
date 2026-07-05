import React, { useState, useContext, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { TicketContext } from '../context/TicketContext';
import { CloudUpload, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const { addTicket } = useContext(TicketContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    title: '',
    description: ''
  });
  const [files, setFiles] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const onDrop = useCallback(acceptedFiles => {
    setFiles(prev => [...prev, ...acceptedFiles]);
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const convertToBase64 = (file) => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
      });
    };

    const processedAttachments = await Promise.all(
      files.map(async (file) => {
        const base64Data = await convertToBase64(file);
        return {
          name: file.name,
          type: file.type,
          data: base64Data
        };
      })
    );

    const result = await addTicket({ ...formData, attachments: processedAttachments });
    if (result.success) {
      setIsSubmitted(true);
      setTimeout(() => {
        navigate('/user-dashboard');
      }, 600);
    } else {
      setSubmitError(result.message || 'Unable to raise the ticket. Please try again.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="home-container animate-fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <div className="glass-panel success-message">
          <CheckCircle size={64} color="var(--success)" />
          <h2>Ticket Submitted Successfully!</h2>
          <p>Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container animate-fade-in">
      <div className="page-header delay-100">
        <h1>Submit a Support Ticket</h1>
        <p className="text-secondary">Please provide detailed information to help us resolve your issue quickly.</p>
      </div>

      <div className="form-wrapper glass-panel delay-200">
        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>User Information</h3>
            <div className="grid-2-col">
              <div className="input-group">
                <label>Full Name</label>
                <input type="text" className="input-field" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="John Doe" />
              </div>
              <div className="input-group">
                <label>Email Address</label>
                <input type="email" className="input-field" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
              </div>
              <div className="input-group" style={{ gridColumn: 'span 2' }}>
                <label>Mobile Number</label>
                <input type="tel" className="input-field" name="mobile" value={formData.mobile} onChange={handleChange} placeholder="+1 234 567 8900" />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Issue Details</h3>
            <div className="input-group">
              <label>Subject</label>
              <input type="text" className="input-field" name="title" value={formData.title} onChange={handleChange} required placeholder="Brief summary of the issue" />
            </div>
            <div className="input-group">
              <label>Description</label>
              <textarea className="input-field" name="description" value={formData.description} onChange={handleChange} required placeholder="Please describe the issue in detail..."></textarea>
            </div>
          </div>

          <div className="form-section">
            <h3>Attachments</h3>
            <div {...getRootProps()} className={`dropzone ${isDragActive ? 'drag-active' : ''}`}>
              <input {...getInputProps()} />
              <CloudUpload size={48} className="dropzone-icon" />
              <p>Drag & drop files here, or click to select files</p>
              <span className="dropzone-hint">Supports PDF, JPG, PNG, DOCX (Max 5MB)</span>
            </div>
            {files.length > 0 && (
              <div className="file-list">
                <h4>Attached Files:</h4>
                <ul>
                  {files.map(file => (
                    <li key={file.name}>{file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {submitError && (
            <div className="error-message" style={{ marginBottom: '1rem', color: 'var(--danger)' }}>
              {submitError}
            </div>
          )}
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => setFormData({fullName:'', mobile:'', email:'', title:'', description:''})}>Reset Form</button>
            <button type="submit" className="btn btn-primary">Submit Ticket</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Home;
