import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TicketContext } from '../context/TicketContext';
import { AuthContext } from '../context/AuthContext';
import { ArrowLeft, MessageSquare, Clock, User } from 'lucide-react';

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets, updateTicketStatus } = useContext(TicketContext);
  const { user } = useContext(AuthContext);
  
  const ticket = tickets.find(t => t.id === id);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    { id: 1, author: 'System', text: 'Ticket created and assigned.', time: new Date(ticket?.createdAt || Date.now()).toLocaleString() }
  ]);

  if (!ticket) {
    return <div className="main-content"><h2>Ticket not found</h2><button className="btn btn-outline" onClick={() => navigate(-1)}>Go Back</button></div>;
  }

  const handleStatusChange = (e) => {
    updateTicketStatus(ticket.id, e.target.value, 'Current Agent');
    setComments([...comments, { id: Date.now(), author: 'System', text: `Status updated to ${e.target.value}`, time: new Date().toLocaleString() }]);
  };

  const addComment = (e) => {
    e.preventDefault();
    if(!comment.trim()) return;
    setComments([...comments, { id: Date.now(), author: 'Current Agent', text: comment, time: new Date().toLocaleString() }]);
    setComment('');
  };

  return (
    <div className="dashboard-container animate-fade-in">
      <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button className="btn btn-outline" style={{ padding: '0.5rem', borderRadius: '50%' }} onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <div>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: 0 }}>
            {ticket.id}
            <span className={`badge ${ticket.status === 'Open' ? 'badge-open' : ticket.status === 'In Progress' ? 'badge-progress' : 'badge-closed'}`} style={{ fontSize: '1rem', padding: '0.2rem 0.8rem' }}>
              {ticket.status}
            </span>
          </h1>
        </div>
      </div>

      <div className="grid-2-col" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2>{ticket.title}</h2>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={16}/> {ticket.fullName}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16}/> {new Date(ticket.createdAt).toLocaleString()}</span>
            </div>
            <div style={{ marginTop: '2rem', lineHeight: '1.6' }}>
              <p>{ticket.description}</p>
            </div>
            {ticket.attachments && ticket.attachments.length > 0 && (
              <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Attachments</h3>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {ticket.attachments.map((file, idx) => (
                    <a key={idx} href={file.data} download={file.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', textDecoration: 'none', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                      {file.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MessageSquare size={20} /> Discussion</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {comments.map(c => (
                <div key={c.id} style={{ padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <strong>{c.author}</strong>
                    <span>{c.time}</span>
                  </div>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
            <form onSubmit={addComment} style={{ display: 'flex', gap: '1rem' }}>
              <input type="text" className="input-field" style={{ flex: 1 }} placeholder="Add a comment..." value={comment} onChange={(e) => setComment(e.target.value)} />
              <button type="submit" className="btn btn-primary">Post</button>
            </form>
          </div>
        </div>

        <div>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Ticket Actions</h3>
            <div className="input-group">
              <label>Update Status</label>
              <select className="input-field" value={ticket.status} onChange={handleStatusChange} disabled={user.role === 'User' && ticket.status === 'Closed'}>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                {(user.role !== 'User' || ticket.status === 'Closed') && (
                  <option value="Closed">Closed</option>
                )}
              </select>
            </div>
            
            {user.role === 'Support' && (
              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>CUSTOMER MOBILE</h4>
                <p className="font-medium">{ticket.mobile || 'Not provided'}</p>
              </div>
            )}

            <div style={{ marginTop: '2rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>ASSIGNED AGENT</h4>
              <p className="font-medium">{ticket.agent || 'Unassigned'}</p>
            </div>
            
            {ticket.status === 'Closed' && (
              <div style={{ marginTop: '1.5rem' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>RESOLUTION TIME</h4>
                <p className="font-medium">{ticket.resolutionTime} minutes</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetails;
