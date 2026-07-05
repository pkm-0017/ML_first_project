import React, { useContext, useState } from 'react';
import { TicketContext } from '../context/TicketContext';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Activity, Clock, Users, CheckCircle, ArrowLeft } from 'lucide-react';
import './Dashboard.css';

const SupportDashboard = () => {
  const { tickets, stats } = useContext(TicketContext);
  const { logout } = useContext(AuthContext);
  const [dateFilter, setDateFilter] = useState('30days');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  // Chart Data preparation
  const statusData = [
    { name: 'Open', value: stats.open },
    { name: 'In Progress', value: stats.inProgress },
    { name: 'Closed', value: stats.closed },
  ];
  const COLORS = ['#ef4444', '#f59e0b', '#10b981'];

  const filteredTickets = tickets.filter(ticket => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Open') return ticket.status === 'Open';
    if (activeTab === 'Pending') return ticket.status === 'In Progress';
    if (activeTab === 'Closed') return ticket.status === 'Closed';
    return true;
  });

  const activeAgents = Array.from(new Set(
    tickets
      .filter(ticket => ticket.agent && ticket.agent.trim())
      .map(ticket => ticket.agent.trim())
  ));

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Open': return <span className="badge badge-open">Open</span>;
      case 'In Progress': return <span className="badge badge-progress">In Progress</span>;
      case 'Closed': return <span className="badge badge-closed">Closed</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="dashboard-container animate-fade-in">
      <div className="page-header delay-100" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }} onClick={logout}>
          <ArrowLeft size={18} /> Back
        </button>
        <div>
          <h1>Support Team Dashboard</h1>
          <p className="text-secondary">Monitor ticket volume and manage support queues.</p>
        </div>
      </div>

      <div className="filters-bar delay-100" style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}>
        <select className="filter-select" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          <option value="today">Today</option>
          <option value="7days">Last 7 Days</option>
          <option value="30days">Last 30 Days</option>
          <option value="custom">Custom Range</option>
        </select>
        
        {dateFilter === 'custom' && (
          <div className="animate-fade-in" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <input type="date" className="input-field" style={{ padding: '0.5rem', minHeight: 'auto' }} value={customStartDate} onChange={(e) => setCustomStartDate(e.target.value)} />
            <span className="text-secondary" style={{ fontSize: '0.9rem', fontWeight: 500 }}>to</span>
            <input type="date" className="input-field" style={{ padding: '0.5rem', minHeight: 'auto' }} value={customEndDate} onChange={(e) => setCustomEndDate(e.target.value)} />
          </div>
        )}
      </div>

      <div className="dashboard-grid delay-200">
        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-primary)' }}><Activity /></div>
          <div className="stat-info">
            <p>Total Tickets</p>
            <h3>{stats.total}</h3>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--warning)' }}><Activity /></div>
          <div className="stat-info">
            <p>Open Tickets</p>
            <h3>{stats.open}</h3>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--warning)' }}><Clock /></div>
          <div className="stat-info">
            <p>Pending Tickets</p>
            <h3>{stats.inProgress}</h3>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)' }}><CheckCircle /></div>
          <div className="stat-info">
            <p>Closed Tickets</p>
            <h3>{stats.closed}</h3>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger)' }}><Clock /></div>
          <div className="stat-info">
            <p>Avg Resolution</p>
            <h3>{stats.avgResolution}m</h3>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--warning)' }}><Users /></div>
          <div className="stat-info">
            <p>Active Agents</p>
            <h3>{activeAgents.length}</h3>
            {activeAgents.length > 0 && (
              <p style={{ marginTop: '0.35rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {activeAgents.slice(0, 3).join(', ')}{activeAgents.length > 3 ? ' + more' : ''}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="charts-grid delay-300" style={{ marginBottom: '2rem' }}>
      </div>

      {/* Global Tickets Table */}
      <div className="table-container glass-panel delay-300">
        <div className="table-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0 }}>Global Ticket Queue</h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className={`btn ${activeTab === 'All' ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }} onClick={() => setActiveTab('All')}>All Tickets</button>
            <button className={`btn ${activeTab === 'Open' ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }} onClick={() => setActiveTab('Open')}>Open</button>
            <button className={`btn ${activeTab === 'Pending' ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }} onClick={() => setActiveTab('Pending')}>Pending</button>
            <button className={`btn ${activeTab === 'Closed' ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }} onClick={() => setActiveTab('Closed')}>Closed</button>
          </div>
        </div>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Issue Title</th>
                <th>Customer Mobile</th>
                <th>Status</th>
                <th>Date Created</th>
                <th>Assigned To</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map(ticket => (
                <tr key={ticket.id}>
                  <td className="font-medium">{ticket.id}</td>
                  <td>{ticket.title}</td>
                  <td>{ticket.mobile || 'Not provided'}</td>
                  <td>{getStatusBadge(ticket.status)}</td>
                  <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
                  <td>{ticket.agent || 'Unassigned'}</td>
                  <td>
                    <Link to={`/ticket/${ticket.id}`} className="btn-link">Manage</Link>
                  </td>
                </tr>
              ))}
              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>No {activeTab !== 'All' ? activeTab.toLowerCase() : ''} tickets found in the queue.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SupportDashboard;
