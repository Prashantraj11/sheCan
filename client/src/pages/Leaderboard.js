import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { internService } from '../services/api';
import InspirationalContent from '../components/InspirationalContent';
import './Leaderboard.css';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedIntern = localStorage.getItem('intern');
    if (!storedIntern) {
      navigate('/login');
      return;
    }

    fetchLeaderboard();
  }, [navigate]);

  const fetchLeaderboard = async () => {
    try {
      const response = await internService.getLeaderboard();
      setLeaderboard(response.data);
    } catch (err) {
      setError('Failed to load leaderboard');
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return '🏅';
    }
  };

  const getRankClass = (rank) => {
    switch (rank) {
      case 1: return 'rank-gold';
      case 2: return 'rank-silver';
      case 3: return 'rank-bronze';
      default: return 'rank-default';
    }
  };

  if (loading) {
    return (
      <div className="leaderboard-container">
        <div className="loading">Loading leaderboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="leaderboard-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="leaderboard-container">
      <header className="leaderboard-header">
        <div className="header-content">
          <div className="header-brand">
            <h1>She Can Foundation - Leaderboard</h1>
            <p className="tagline">Celebrating our champions of women's empowerment</p>
          </div>
          <div className="header-actions">
            <Link to="/dashboard" className="nav-link">📊 Dashboard</Link>
          </div>
        </div>
      </header>

      <main className="leaderboard-main">
        <div className="leaderboard-intro">
          <h2>Top Changemakers 🌟</h2>
          <p>See how our amazing interns are making a difference in women's lives!</p>
          <div className="inspirational-banner">
            <InspirationalContent />
          </div>
        </div>

        <div className="leaderboard-stats">
          <div className="stat-item">
            <span className="stat-number">{leaderboard.length}</span>
            <span className="stat-label">Total Interns</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              ₹{leaderboard.reduce((sum, intern) => sum + intern.totalDonations, 0).toLocaleString()}
            </span>
            <span className="stat-label">Total Raised</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              ₹{leaderboard.length > 0 ? Math.round(leaderboard.reduce((sum, intern) => sum + intern.totalDonations, 0) / leaderboard.length).toLocaleString() : 0}
            </span>
            <span className="stat-label">Average per Intern</span>
          </div>
        </div>

        <div className="leaderboard-table-container">
          <div className="table-header">
            <h3>🎯 Current Rankings</h3>
            <button onClick={fetchLeaderboard} className="refresh-btn">
              🔄 Refresh
            </button>
          </div>

          <div className="leaderboard-table">
            {leaderboard.map((intern, index) => (
              <div 
                key={intern.referralCode} 
                className={`leaderboard-row ${getRankClass(intern.rank)}`}
              >
                <div className="rank-section">
                  <span className="rank-icon">{getRankIcon(intern.rank)}</span>
                  <span className="rank-number">#{intern.rank}</span>
                </div>

                <div className="intern-info">
                  <h4 className="intern-name">{intern.name}</h4>
                  <span className="referral-code">{intern.referralCode}</span>
                </div>

                <div className="donation-amount">
                  <span className="amount">₹{intern.totalDonations.toLocaleString()}</span>
                  <span className="amount-label">raised</span>
                </div>

                <div className="performance-indicator">
                  {intern.rank <= 3 && (
                    <span className="performance-badge">
                      {intern.rank === 1 ? '👑 Champion' : 
                       intern.rank === 2 ? '⭐ Superstar' : 
                       '🔥 Rising Star'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {leaderboard.length === 0 && (
            <div className="empty-state">
              <p>No data available yet. Be the first to start fundraising! 🚀</p>
            </div>
          )}
        </div>

        <div className="leaderboard-footer">
          <div className="motivational-section">
            <h3>🚀 Ready to Climb the Rankings?</h3>
            <p>Every donation counts! Share your referral code and make a difference.</p>
            <Link to="/dashboard" className="cta-button">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Leaderboard;
