import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import InspirationalContent from '../components/InspirationalContent';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(email);
      if (response.data.success) {
        localStorage.setItem('intern', JSON.stringify(response.data.intern));
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setEmail('prashantraj02r@gmail.com');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="foundation-brand">She Can Foundation</h1>
          <div className="foundation-tagline">
            "Together We Can Change The World"
          </div>
          <h2>Welcome Back!</h2>
          <p>Sign in to your intern dashboard and continue making a difference</p>
        </div>

        <InspirationalContent type="quote" />

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading} className="auth-button">
            {loading ? 'Signing in...' : 'Sign In & Start Empowering'}
          </button>

          <button 
            type="button" 
            onClick={handleDemoLogin}
            className="demo-button"
          >
            Try Demo Account
          </button>
        </form>

        <div className="women-empowerment-message">
          <h4>Empowering Women, Changing Lives</h4>
          <p>Join our mission to create a world where every woman has the opportunity to thrive, succeed, and lead positive change in their communities.</p>
        </div>

        <div className="auth-footer">
          <p>
            New to our mission? 
            <Link to="/signup" className="auth-link">Join us and make a difference</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
