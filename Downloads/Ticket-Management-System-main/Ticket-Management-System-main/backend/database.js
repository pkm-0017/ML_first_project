const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Ticket = require('./models/Ticket');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://proxypratyush18:mongoDB%2318pass@ac-s5c2aem-shard-00-00.a0prkad.mongodb.net:27017,ac-s5c2aem-shard-00-01.a0prkad.mongodb.net:27017,ac-s5c2aem-shard-00-02.a0prkad.mongodb.net:27017/?ssl=true&replicaSet=atlas-trbqrt-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(MONGODB_URI, {
  dbName: 'ticketsys'
})
.then(async () => {
  console.log('✅ Connected to MongoDB Atlas');
  
  // Seed database from data.json or fallback array if empty
  try {
    const count = await Ticket.countDocuments();
    if (count === 0) {
      const dataJsonPath = path.join(__dirname, 'data.json');
      let initialTickets = [];

      if (fs.existsSync(dataJsonPath)) {
        const seedData = JSON.parse(fs.readFileSync(dataJsonPath, 'utf8'));
        initialTickets = seedData.map(t => ({
          id: t.id,
          title: t.title,
          description: t.description,
          fullName: t.fullName || 'User',
          email: t.email || '',
          mobile: t.mobile || '',
          status: t.status || 'Open',
          createdAt: t.createdAt || new Date().toISOString(),
          agent: t.agent || null,
          resolutionTime: t.resolutionTime || null
        }));
      } else {
        // Fallback hardcoded tickets if data.json is missing
        initialTickets = [
          {
            id: 'TKT-1001',
            title: 'Cannot access email account',
            description: 'I keep getting an incorrect password error when trying to log in.',
            fullName: 'Alice Smith',
            email: 'alice@example.com',
            mobile: '555-0101',
            status: 'Open',
            createdAt: new Date().toISOString(),
            agent: null,
            resolutionTime: null
          },
          {
            id: 'TKT-1002',
            title: 'Requesting software installation',
            description: 'Need Adobe Creative Cloud installed on my new laptop.',
            fullName: 'Bob Johnson',
            email: 'bob@example.com',
            mobile: '555-0102',
            status: 'In Progress',
            createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
            agent: 'Support Team',
            resolutionTime: null
          }
        ];
      }

      if (initialTickets.length > 0) {
        await Ticket.insertMany(initialTickets);
        console.log(`✅ Seeded ${initialTickets.length} tickets to MongoDB`);
      }
    }
  } catch (err) {
    console.error('⚠️ Seeding error:', err.message);
  }
})
.catch(err => {
  console.error('❌ MongoDB Connection Error:', err.message);
});

module.exports = mongoose.connection;
