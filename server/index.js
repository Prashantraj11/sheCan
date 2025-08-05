const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs-extra');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const DATA_DIR = path.join(__dirname, 'data');
const INTERNS_FILE = path.join(DATA_DIR, 'interns.json');
const DONATIONS_FILE = path.join(DATA_DIR, 'donations.json');

fs.ensureDirSync(DATA_DIR);

const initializeDataFiles = async () => {
  try {
    if (!await fs.pathExists(INTERNS_FILE)) {
      const defaultInterns = [
        {
          id: 1,
          name: 'Prashant Raj',
          email: 'prashantraj02r@gmail.com',
          referralCode: 'prashantraj2025',
          totalDonations: 15000,
          joinDate: '2025-01-01',
          rewards: [
            { name: 'Welcome Badge', unlocked: true, description: 'Joined the program' },
            { name: 'First Donation', unlocked: true, description: 'Received first donation' },
            { name: 'Top Performer', unlocked: true, description: 'Raised over Rs.10,000' },
            { name: 'Team Leader', unlocked: false, description: 'Raise over Rs.50,000' }
          ]
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          email: 'sarah.johnson@email.com',
          referralCode: 'sarahjohnson2025',
          totalDonations: 12500,
          joinDate: '2025-01-05',
          rewards: [
            { name: 'Welcome Badge', unlocked: true, description: 'Joined the program' },
            { name: 'First Donation', unlocked: true, description: 'Received first donation' },
            { name: 'Top Performer', unlocked: true, description: 'Raised over Rs.10,000' },
            { name: 'Team Leader', unlocked: false, description: 'Raise over Rs.50,000' }
          ]
        },
        {
          id: 3,
          name: 'Rahul Sharma',
          email: 'rahul.sharma@email.com',
          referralCode: 'rahulsharma2025',
          totalDonations: 8750,
          joinDate: '2025-01-10',
          rewards: [
            { name: 'Welcome Badge', unlocked: true, description: 'Joined the program' },
            { name: 'First Donation', unlocked: true, description: 'Received first donation' },
            { name: 'Top Performer', unlocked: false, description: 'Raise over Rs.10,000' },
            { name: 'Team Leader', unlocked: false, description: 'Raise over Rs.50,000' }
          ]
        }
      ];
      await fs.writeJSON(INTERNS_FILE, defaultInterns, { spaces: 2 });
    }

    if (!await fs.pathExists(DONATIONS_FILE)) {
      const defaultDonations = [
        { id: 1, internId: 1, amount: 5000, date: '2025-01-15', donor: 'Anonymous' },
        { id: 2, internId: 1, amount: 7500, date: '2025-01-20', donor: 'Tech Corp' },
        { id: 3, internId: 1, amount: 2500, date: '2025-01-25', donor: 'John Doe' },
        { id: 4, internId: 2, amount: 7500, date: '2025-01-18', donor: 'Startup Inc' },
        { id: 5, internId: 2, amount: 5000, date: '2025-01-22', donor: 'Angel Investor' },
        { id: 6, internId: 3, amount: 4500, date: '2025-01-12', donor: 'Family Fund' },
        { id: 7, internId: 3, amount: 4250, date: '2025-01-28', donor: 'Community' }
      ];
      await fs.writeJSON(DONATIONS_FILE, defaultDonations, { spaces: 2 });
    }
  } catch (error) {
    console.error('Error initializing data files:', error);
  }
};

const readInterns = async () => {
  try {
    return await fs.readJSON(INTERNS_FILE);
  } catch (error) {
    return [];
  }
};

const writeInterns = async (interns) => {
  try {
    await fs.writeJSON(INTERNS_FILE, interns, { spaces: 2 });
  } catch (error) {
    console.error('Error writing interns:', error);
  }
};

const readDonations = async () => {
  try {
    return await fs.readJSON(DONATIONS_FILE);
  } catch (error) {
    return [];
  }
};

app.get('/api/leaderboard', async (req, res) => {
  try {
    const interns = await readInterns();
    const leaderboard = interns
      .sort((a, b) => b.totalDonations - a.totalDonations)
      .map((intern, index) => ({
        rank: index + 1,
        name: intern.name,
        totalDonations: intern.totalDonations,
        referralCode: intern.referralCode
      }));
    
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

app.get('/api/intern/:id', async (req, res) => {
  try {
    const interns = await readInterns();
    const intern = interns.find(i => i.id === parseInt(req.params.id));
    
    if (!intern) {
      return res.status(404).json({ error: 'Intern not found' });
    }
    
    res.json(intern);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch intern data' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email } = req.body;
    const interns = await readInterns();
    const intern = interns.find(i => i.email.toLowerCase() === email.toLowerCase());
    
    if (!intern) {
      return res.status(404).json({ error: 'Intern not found' });
    }
    
    res.json({ 
      success: true, 
      intern: { 
        id: intern.id, 
        name: intern.name, 
        email: intern.email 
      } 
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email } = req.body;
    const interns = await readInterns();
    
    const existingIntern = interns.find(i => i.email.toLowerCase() === email.toLowerCase());
    if (existingIntern) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    
    const referralCode = name.toLowerCase().replace(/\s+/g, '') + '2025';
    
    const newIntern = {
      id: Math.max(...interns.map(i => i.id), 0) + 1,
      name,
      email,
      referralCode,
      totalDonations: 0,
      joinDate: new Date().toISOString().split('T')[0],
      rewards: [
        { name: 'Welcome Badge', unlocked: true, description: 'Joined the program' },
        { name: 'First Donation', unlocked: false, description: 'Receive first donation' },
        { name: 'Top Performer', unlocked: false, description: 'Raise over Rs.10,000' },
        { name: 'Team Leader', unlocked: false, description: 'Raise over Rs.50,000' }
      ]
    };
    
    interns.push(newIntern);
    await writeInterns(interns);
    
    res.json({ 
      success: true, 
      intern: { 
        id: newIntern.id, 
        name: newIntern.name, 
        email: newIntern.email 
      } 
    });
  } catch (error) {
    res.status(500).json({ error: 'Signup failed' });
  }
});

app.post('/api/donation', async (req, res) => {
  try {
    const { internId, amount, donor } = req.body;
    const interns = await readInterns();
    const donations = await readDonations();
    
    const internIndex = interns.findIndex(i => i.id === parseInt(internId));
    if (internIndex === -1) {
      return res.status(404).json({ error: 'Intern not found' });
    }
    
    interns[internIndex].totalDonations += parseFloat(amount);
    
    const total = interns[internIndex].totalDonations;
    if (total > 0 && !interns[internIndex].rewards[1].unlocked) {
      interns[internIndex].rewards[1].unlocked = true;
    }
    if (total >= 10000 && !interns[internIndex].rewards[2].unlocked) {
      interns[internIndex].rewards[2].unlocked = true;
    }
    if (total >= 50000 && !interns[internIndex].rewards[3].unlocked) {
      interns[internIndex].rewards[3].unlocked = true;
    }
    
    const newDonation = {
      id: Math.max(...donations.map(d => d.id), 0) + 1,
      internId: parseInt(internId),
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0],
      donor: donor || 'Anonymous'
    };
    
    donations.push(newDonation);
    
    await writeInterns(interns);
    await fs.writeJSON(DONATIONS_FILE, donations, { spaces: 2 });
    
    res.json({ success: true, donation: newDonation });
  } catch (error) {
    res.status(500).json({ error: 'Failed to record donation' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running!', timestamp: new Date().toISOString() });
});

const startServer = async () => {
  await initializeDataFiles();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();

module.exports = app;
