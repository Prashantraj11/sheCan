import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import InspirationalContent from '../components/InspirationalContent';
import './Auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.signup(formData.name, formData.email);
      if (response.data.success) {
        localStorage.setItem('intern', JSON.stringify(response.data.intern));
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="foundation-brand">She Can Foundation</h1>
          <div className="foundation-tagline">
            "Together We Can Change The World"
          </div>
          <h2>Join Our Mission</h2>
          <p>Become part of a movement that empowers women and creates lasting change</p>
        </div>

        <InspirationalContent type="fact" />

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading} className="auth-button">
            {loading ? 'Creating Account...' : 'Join the Movement'}
          </button>
        </form>

        <div className="women-empowerment-message">
          <h4>Why Your Participation Matters</h4>
          <p>As a She Can Foundation intern, you'll help bridge the gender gap, provide educational opportunities, and create pathways for women's economic empowerment globally.</p>
        </div>

        <div className="auth-footer">
          <p>
            Already part of our mission? 
            <Link to="/login" className="auth-link">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
