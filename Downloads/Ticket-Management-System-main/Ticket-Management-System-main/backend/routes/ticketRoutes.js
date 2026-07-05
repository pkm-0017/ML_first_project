const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
// Require database to trigger connection
require('../database');

// GET /api/tickets/analytics
router.get('/analytics', async (req, res) => {
  try {
    const total = await Ticket.countDocuments();
    const open = await Ticket.countDocuments({ status: 'Open' });
    const inProgress = await Ticket.countDocuments({ status: 'In Progress' });
    const closed = await Ticket.countDocuments({ status: 'Closed' });

    const closedTickets = await Ticket.find({ status: 'Closed', resolutionTime: { $ne: null } });
    let avgResolution = 0;
    if (closedTickets.length > 0) {
      const totalTime = closedTickets.reduce((acc, t) => acc + (t.resolutionTime || 0), 0);
      avgResolution = totalTime / closedTickets.length;
    }

    res.json({
      total,
      open,
      inProgress,
      closed,
      avgResolution: parseFloat(avgResolution.toFixed(1))
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ message: 'Error fetching analytics' });
  }
});

// GET /api/tickets
router.get('/', async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    res.status(500).json({ message: 'Error fetching tickets' });
  }
});

// POST /api/tickets
router.post('/', async (req, res) => {
  try {
    // Generate next ID based on current max numeric suffix
    const ticketsForId = await Ticket.find({}, { id: 1 });
    let maxNum = 1000;
    ticketsForId.forEach(t => {
      const match = t.id.match(/TKT-(\d+)/);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) {
          maxNum = num;
        }
      }
    });
    const nextNum = maxNum + 1;
    const newId = `TKT-${nextNum}`;

    const newTicket = new Ticket({
      id:             newId,
      title:          req.body.title,
      description:    req.body.description,
      fullName:       req.body.fullName       || 'User',
      email:          req.body.email          || '',
      mobile:         req.body.mobile         || '',
      status:         'Open',
      createdAt:      new Date().toISOString(),
      agent:          null,
      resolutionTime: null,
      attachments:    req.body.attachments    || []
    });

    await newTicket.save();
    res.status(201).json(newTicket);
  } catch (error) {
    console.error('Error creating ticket:', error);
    res.status(500).json({ message: 'Error creating ticket' });
  }
});

// PUT /api/tickets/:id/status
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, agent } = req.body;

    const ticket = await Ticket.findOne({ id });
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    ticket.status = status;
    if (agent && !ticket.agent) {
      ticket.agent = agent;
    }

    // Calculate resolution time when closing
    if (status === 'Closed' && !ticket.resolutionTime) {
      const created = new Date(ticket.createdAt).getTime();
      const now = Date.now();
      const diffMins = Math.max(1, Math.floor((now - created) / 60000));
      ticket.resolutionTime = diffMins > 10 ? diffMins : 15;
    }

    await ticket.save();
    res.json(ticket);
  } catch (error) {
    console.error('Error updating ticket status:', error);
    res.status(500).json({ message: 'Error updating ticket' });
  }
});

module.exports = router;
