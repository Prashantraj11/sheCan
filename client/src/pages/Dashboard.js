import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { internService, donationService } from '../services/api';
import InspirationalContent from '../components/InspirationalContent';
import './Dashboard.css';

const Dashboard = () => {
  const [internData, setInternData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [donationAmount, setDonationAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedIntern = localStorage.getItem('intern');
    if (!storedIntern) {
      navigate('/login');
      return;
    }

    const intern = JSON.parse(storedIntern);
    fetchInternData(intern.id);
  }, [navigate]);

  const fetchInternData = async (internId) => {
    try {
      const response = await internService.getIntern(internId);
      setInternData(response.data);
    } catch (err) {
      setError('Failed to load intern data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDonation = async (e) => {
    e.preventDefault();
    if (!donationAmount || donationAmount <= 0) return;

    try {
      await donationService.recordDonation(
        internData.id,
        parseFloat(donationAmount),
        donorName || 'Anonymous'
      );
      
      await fetchInternData(internData.id);
      
      setDonationAmount('');
      setDonorName('');
      setShowDonationForm(false);
    } catch (err) {
      setError('Failed to record donation');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('intern');
    navigate('/login');
  };

  const copyReferralCode = () => {
    navigator.clipboard.writeText(internData.referralCode);
    alert('Referral code copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  const unlockedRewards = internData?.rewards?.filter(r => r.unlocked) || [];
  const lockedRewards = internData?.rewards?.filter(r => !r.unlocked) || [];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-brand">
            <h1>She Can Foundation</h1>
            <p className="tagline">Together We Can Change The World</p>
          </div>
          <div className="header-actions">
            <Link to="/leaderboard" className="nav-link">🏆 Leaderboard</Link>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="welcome-section">
          <h2>Welcome back, {internData?.name}! �</h2>
          <p>Track your fundraising progress and help empower women worldwide</p>
          <div className="inspirational-banner">
            <InspirationalContent />
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card primary">
            <div className="stat-icon">�</div>
            <div className="stat-content">
              <h3>Total Raised</h3>
              <p className="stat-value">₹{internData?.totalDonations?.toLocaleString()}</p>
              <span className="stat-label">Empowering women's futures!</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🔗</div>
            <div className="stat-content">
              <h3>Referral Code</h3>
              <p className="stat-value">{internData?.referralCode}</p>
              <button onClick={copyReferralCode} className="copy-btn">
                📋 Share Your Impact
              </button>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🌟</div>
            <div className="stat-content">
              <h3>Changemaker Since</h3>
              <p className="stat-value">
                {new Date(internData?.joinDate).toLocaleDateString()}
              </p>
              <span className="stat-label">Making a difference!</span>
            </div>
          </div>

          <div className="stat-card action">
            <div className="stat-icon">💪</div>
            <div className="stat-content">
              <h3>Add Donation</h3>
              <button 
                onClick={() => setShowDonationForm(true)}
                className="add-donation-btn"
              >
                Record New Donation
              </button>
            </div>
          </div>
        </div>

        <div className="impact-section">
          <h3>🌍 Your Impact on Women's Empowerment</h3>
          <div className="impact-cards">
            <div className="impact-card">
              <div className="impact-number">{Math.floor((internData?.totalDonations || 0) / 500)}</div>
              <div className="impact-text">Women could receive skills training with your donations</div>
            </div>
            <div className="impact-card">
              <div className="impact-number">{Math.floor((internData?.totalDonations || 0) / 1000)}</div>
              <div className="impact-text">Girls could get a month of quality education</div>
            </div>
            <div className="impact-card">
              <div className="impact-number">{Math.floor((internData?.totalDonations || 0) / 750)}</div>
              <div className="impact-text">Women could receive healthcare support</div>
            </div>
          </div>
        </div>

        <div className="rewards-section">
          <h3>🏅 Milestones & Achievements</h3>
          <p className="section-subtitle">Celebrating your journey in women's empowerment</p>
          
          <div className="rewards-container">
            <div className="rewards-category">
              <h4>✅ Unlocked Milestones ({unlockedRewards.length})</h4>
              <div className="rewards-grid">
                {unlockedRewards.map((reward, index) => (
                  <div key={index} className="reward-card unlocked">
                    <div className="reward-header">
                      <span className="reward-badge">💜</span>
                      <h5>{reward.name}</h5>
                    </div>
                    <p>{reward.description}</p>
                    <span className="reward-status">Achieved!</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rewards-category">
              <h4>🎯 Next Milestones ({lockedRewards.length})</h4>
              <div className="rewards-grid">
                {lockedRewards.map((reward, index) => (
                  <div key={index} className="reward-card locked">
                    <div className="reward-header">
                      <span className="reward-badge">🌟</span>
                      <h5>{reward.name}</h5>
                    </div>
                    <p>{reward.description}</p>
                    <span className="reward-status">Keep going!</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {showDonationForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>� Record New Donation</h3>
              <p className="modal-subtitle">Every contribution makes a difference in women's lives</p>
              <button 
                onClick={() => setShowDonationForm(false)}
                className="close-btn"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleAddDonation} className="donation-form">
              <div className="form-group">
                <label htmlFor="amount">Donation Amount (₹)</label>
                <input
                  type="number"
                  id="amount"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  placeholder="Enter amount"
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="donor">Donor Name (Optional)</label>
                <input
                  type="text"
                  id="donor"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Enter donor name or leave blank for Anonymous"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  Record Donation
                </button>
                <button 
                  type="button" 
                  onClick={() => setShowDonationForm(false)}
                  className="cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
