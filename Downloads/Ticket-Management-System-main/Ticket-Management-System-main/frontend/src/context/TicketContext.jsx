import React, { createContext, useState, useEffect } from 'react';

export const TicketContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || '/api/tickets';

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({ total: 0, open: 0, closed: 0, inProgress: 0, avgResolution: 0 });

  const fetchTickets = async () => {
    try {
      const res = await fetch(API_URL);
      if(res.ok) {
        const data = await res.json();
        setTickets(data);
      }
    } catch (err) {
      console.error("Failed to fetch tickets:", err);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await fetch(`${API_URL}/analytics`);
      if (res.ok) {
        const data = await res.json();
        // Backend returns { total, open, inProgress, closed, avgResolution }
        setStats({
          total: data.total || 0,
          open: data.open || 0,
          inProgress: data.inProgress || 0,
          closed: data.closed || 0,
          avgResolution: data.avgResolution || 0
        });
      }
    } catch (err) {
      console.error("Failed to fetch analytics:", err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  useEffect(() => {
    // Whenever tickets are updated locally or fetched, refresh stats
    const inProgress = tickets.filter(t => t.status === 'In Progress').length;
    setStats(prev => ({ ...prev, inProgress }));
    fetchAnalytics();
  }, [tickets]);

  const addTicket = async (ticketData) => {
    // Generate a temporary ID and ticket to display in the UI instantly
    const tempId = `TKT-${Math.floor(Math.random() * 1000000)}`;
    const tempTicket = {
      id: tempId,
      title: ticketData.title,
      description: ticketData.description,
      fullName: ticketData.fullName || 'User',
      email: ticketData.email || '',
      mobile: ticketData.mobile || '',
      status: 'Open',
      createdAt: new Date().toISOString(),
      agent: null,
      resolutionTime: null,
      isOptimistic: true,
      attachments: ticketData.attachments || []
    };

    // Add optimistically to state immediately
    setTickets(prev => [tempTicket, ...prev]);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticketData)
      });
      if (res.ok) {
        const newTicket = await res.json();
        // Replace temporary ticket with server-created ticket
        setTickets(prev => prev.map(t => t.id === tempId ? newTicket : t));
        return { success: true, ticket: newTicket };
      }

      const errorMessage = await res.text();
      setTickets(prev => prev.filter(t => t.id !== tempId));
      return { success: false, message: errorMessage || 'Unable to create ticket right now.' };
    } catch (err) {
      console.error("Failed to add ticket:", err);
      // Rollback on connection failure
      setTickets(prev => prev.filter(t => t.id !== tempId));
      return { success: false, message: 'Unable to reach the support service. Please try again.' };
    }
  };

  const updateTicketStatus = async (id, newStatus, agent) => {
    // Keep reference of current state for potential rollback
    const originalTickets = [...tickets];

    // Optimistically update status locally
    const updatedTickets = tickets.map(t => {
      if (t.id === id) {
        let resolutionTime = t.resolutionTime;
        if (newStatus === 'Closed' && !resolutionTime) {
          const created = new Date(t.createdAt).getTime();
          const now = Date.now();
          const diffMins = Math.max(1, Math.floor((now - created) / 60000));
          resolutionTime = diffMins > 10 ? diffMins : 15;
        }
        return {
          ...t,
          status: newStatus,
          agent: t.agent || agent || null,
          resolutionTime
        };
      }
      return t;
    });

    setTickets(updatedTickets);

    try {
      const res = await fetch(`${API_URL}/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, agent: agent })
      });
      if (!res.ok) {
        // Rollback if server rejects the update
        setTickets(originalTickets);
      }
    } catch (err) {
      console.error("Failed to update ticket status:", err);
      // Rollback on network failure
      setTickets(originalTickets);
    }
  };

  return (
    <TicketContext.Provider value={{ tickets, stats, addTicket, updateTicketStatus }}>
      {children}
    </TicketContext.Provider>
  );
};
