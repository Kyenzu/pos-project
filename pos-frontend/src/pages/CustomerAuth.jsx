import React, { useState } from 'react';
import { authService, customerAuthService } from '../services/authService';
import './AuthPages.css';

export default function CustomerAuth({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await authService.login(email, password);
      onLoginSuccess(result);
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const result = await customerAuthService.register(name, email, password, phone, address);
      setSuccess('Account created successfully! Redirecting to login...');
      
      // Reset form
      setName('');
      setEmail('');
      setPassword('');
      setPhone('');
      setAddress('');
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        setIsRegister(false);
        setSuccess('');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestContinue = () => {
    onLoginSuccess({
      token: 'guest-token',
      customer: {
        id: null,
        name: 'Guest Customer',
        email: null,
      },
      isGuest: true,
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>{isRegister ? 'Register' : 'Login'}</h1>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {!isRegister ? (
          // Login Form
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'Loading...' : 'Login'}
            </button>

            <div className="form-divider">
              <span>or</span>
            </div>

            <button
              type="button"
              onClick={handleGuestContinue}
              className="btn-guest"
            >
              Continue as Guest
            </button>

            <div className="auth-toggle">
              <p>Don't have an account? <button type="button" className="toggle-link" onClick={() => { setIsRegister(true); setError(''); }}>Register here</button></p>
            </div>
          </form>
        ) : (
          // Register Form
          <form onSubmit={handleRegisterSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-password">Password</label>
              <input
                id="reg-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input
                id="address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'Creating Account...' : 'Register'}
            </button>

            <div className="auth-toggle">
              <p>Already have an account? <button type="button" className="toggle-link" onClick={() => { setIsRegister(false); setError(''); }}>Login here</button></p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
