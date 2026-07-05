const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  fullName: {
    type: String,
    default: 'User'
  },
  email: {
    type: String,
    default: ''
  },
  mobile: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Closed'],
    default: 'Open'
  },
  createdAt: {
    type: String,
    default: () => new Date().toISOString()
  },
  agent: {
    type: String,
    default: null
  },
  resolutionTime: {
    type: Number,
    default: null
  },
  attachments: {
    type: Array,
    default: []
  }
});

module.exports = mongoose.model('Ticket', ticketSchema);
