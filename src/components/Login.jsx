import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaShieldAlt, FaEnvelope, FaLock, FaUserCircle, FaUsers, FaUserTie, FaUserSecret } from 'react-icons/fa';
import { DEMO_CREDENTIALS, validateCredentials } from '../utils/constants';
import '../styles/login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showCredentials, setShowCredentials] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const user = validateCredentials(email, password);
      
      if (user) {
        localStorage.setItem('token', `token-${user.id}-${Date.now()}`);
        localStorage.setItem('user', JSON.stringify(user));
        toast.success(`Welcome back, ${user.name}! Redirecting...`);
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        toast.error('Invalid credentials! Check demo credentials below.');
      }
      setLoading(false);
    }, 1000);
  };

  const fillCredentials = (cred) => {
    setEmail(cred.email);
    setPassword(cred.password);
    toast.success(`Selected: ${cred.name}`);
  };

  const getRoleIcon = (role) => {
    switch(role) {
      case 'ADMIN': return <FaUserTie />;
      case 'INVESTIGATOR': return <FaUserSecret />;
      default: return <FaUserCircle />;
    }
  };

  return (
    <div className="login-container">
      <div className="login-card animate-slide-up">
        <div className="login-header">
          <div className="login-icon">
            <FaShieldAlt />
          </div>
          <h1 className="login-title">Fraud Detective</h1>
          <p className="login-subtitle">AI-Powered Insurance Claim Verification</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">
              <FaEnvelope style={{ marginRight: '8px' }} /> Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <FaLock style={{ marginRight: '8px' }} /> Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%' }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button 
            onClick={() => setShowCredentials(!showCredentials)}
            className="btn-secondary"
            style={{ fontSize: '12px', padding: '8px 16px' }}
          >
            <FaUsers style={{ marginRight: '8px' }} />
            {showCredentials ? 'Hide Demo Credentials' : 'Show Demo Credentials'}
          </button>
        </div>

        {showCredentials && (
          <div className="demo-credentials-grid">
            <h3 style={{ marginBottom: '15px', fontSize: '16px', color: '#333' }}>
              🎭 Click any credential to auto-fill:
            </h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              {DEMO_CREDENTIALS.map((cred) => (
                <div
                  key={cred.id}
                  onClick={() => fillCredentials(cred)}
                  className="credential-card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 15px',
                    background: '#f8f9fa',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    border: '1px solid #e0e0e0'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#e8f4f8';
                    e.currentTarget.style.transform = 'translateX(5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#f8f9fa';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '24px' }}>{cred.avatar}</span>
                    <div>
                      <div style={{ fontWeight: 'bold', color: '#333' }}>{cred.name}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>{cred.email}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ 
                      background: '#667eea', 
                      color: 'white', 
                      padding: '4px 8px', 
                      borderRadius: '5px',
                      fontSize: '10px',
                      fontWeight: 'bold'
                    }}>
                      {cred.role}
                    </span>
                    <span style={{ fontSize: '12px', color: '#666' }}>🔑 {cred.password}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="demo-info" style={{ marginTop: '20px' }}>
          <p style={{ marginBottom: '5px' }}>🔐 Quick Access:</p>
          <p style={{ fontSize: '12px' }}>
            <strong>Admin:</strong> admin@example.com / admin123 &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>Claims:</strong> claims@example.com / claims123
          </p>
          <p style={{ fontSize: '12px', marginTop: '5px' }}>
            <strong>Agent:</strong> agent@example.com / agent123 &nbsp;&nbsp;|&nbsp;&nbsp;
            <strong>Demo:</strong> demo@example.com / demo123
          </p>
        </div>

        <div className="login-footer">
          <p>© 2024 Fraud Detective System | Secure Insurance Claim Verification</p>
        </div>
      </div>
    </div>
  );
}

export default Login;