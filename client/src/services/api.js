const API_BASE_URL = 'http://localhost:5000/api';

// Auth Service
export const authService = {
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return { data: await response.json() };
  },

  signup: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return { data: await response.json() };
  }
};

// Intern Service
export const internService = {
  getIntern: async (id) => {
    const response = await fetch(`${API_BASE_URL}/intern/${id}`);
    return { data: await response.json() };
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return { data: await response.json() };
  },

  signup: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return { data: await response.json() };
  },

  getLeaderboard: async () => {
    const response = await fetch(`${API_BASE_URL}/leaderboard`);
    return { data: await response.json() };
  }
};

// Donation Service
export const donationService = {
  recordDonation: async (internId, amount, donorName) => {
    const response = await fetch(`${API_BASE_URL}/donation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ internId, amount, donorName }),
    });
    return { data: await response.json() };
  }
};
