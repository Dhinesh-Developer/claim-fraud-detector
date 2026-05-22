import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { 
  FaShieldAlt, FaSignOutAlt, FaFileAlt, FaExclamationTriangle, 
  FaClock, FaCheckCircle, FaPlus, FaChartLine, FaCar 
} from 'react-icons/fa';
import { PieChart, Pie, Cell, Tooltip, Legend, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import '../styles/dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({ total: 0, fraudulent: 0, pending: 0, safe: 0 });
  const [recentClaims, setRecentClaims] = useState([]);
  const [user, setUser] = useState({ name: 'User', email: '' });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setTimeout(() => {
      setStats({ total: 145, fraudulent: 23, pending: 12, safe: 110 });
      setRecentClaims([
        { id: 1, vehicle: 'MH01AB1234', amount: 75000, score: 85, status: 'FRAUDULENT', date: '2024-01-15' },
        { id: 2, vehicle: 'DL02CD5678', amount: 12000, score: 15, status: 'SAFE', date: '2024-01-14' },
        { id: 3, vehicle: 'KA03EF9012', amount: 35000, score: 45, status: 'MEDIUM_RISK', date: '2024-01-13' },
        { id: 4, vehicle: 'TN04GH3456', amount: 52000, score: 72, status: 'FRAUDULENT', date: '2024-01-12' },
        { id: 5, vehicle: 'GJ05IJ7890', amount: 18000, score: 22, status: 'SAFE', date: '2024-01-11' },
      ]);
      setLoading(false);
    }, 500);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const pieData = [
    { name: 'Safe Claims', value: stats.safe, color: '#28a745' },
    { name: 'Fraudulent', value: stats.fraudulent, color: '#dc3545' },
    { name: 'Pending', value: stats.pending, color: '#ffc107' }
  ];

  const trendData = [
    { month: 'Sep', claims: 28, fraud: 5 },
    { month: 'Oct', claims: 32, fraud: 6 },
    { month: 'Nov', claims: 35, fraud: 4 },
    { month: 'Dec', claims: 30, fraud: 5 },
    { month: 'Jan', claims: 20, fraud: 3 },
  ];

  const getScoreClass = (score) => {
    if (score > 60) return 'badge-fraud';
    if (score > 30) return 'badge-medium';
    return 'badge-safe';
  };

  const getProgressClass = (score) => {
    if (score > 60) return 'high';
    if (score > 30) return 'medium';
    return 'low';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="spinner"></div>
          <p className="loading-text">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo" onClick={() => navigate('/dashboard')}>
              <FaShieldAlt className="logo-icon" />
              <div>
                <div className="logo-title">Fraud Detective</div>
                <div className="logo-subtitle">AI-Powered Claim Verification</div>
              </div>
            </div>
            <div className="user-info">
              <div className="user-name">
                <div className="name">{user.name}</div>
                <div className="email">{user.email}</div>
              </div>
              <button onClick={handleLogout} className="btn-danger">
                <FaSignOutAlt style={{ marginRight: '8px' }} /> Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="main-content">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">Total Claims</span>
                <FaFileAlt style={{ fontSize: '32px', color: '#667eea', opacity: 0.5 }} />
              </div>
              <div className="stat-value">{stats.total}</div>
              <div className="stat-change positive">↑ 12% from last month</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">Fraudulent Claims</span>
                <FaExclamationTriangle style={{ fontSize: '32px', color: '#dc3545', opacity: 0.5 }} />
              </div>
              <div className="stat-value" style={{ color: '#dc3545' }}>{stats.fraudulent}</div>
              <div className="stat-change negative">⚠️ {((stats.fraudulent/stats.total)*100).toFixed(1)}% detection rate</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">Safe Claims</span>
                <FaCheckCircle style={{ fontSize: '32px', color: '#28a745', opacity: 0.5 }} />
              </div>
              <div className="stat-value" style={{ color: '#28a745' }}>{stats.safe}</div>
              <div className="stat-change positive">✓ Auto-approved</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-label">Pending Review</span>
                <FaClock style={{ fontSize: '32px', color: '#ffc107', opacity: 0.5 }} />
              </div>
              <div className="stat-value" style={{ color: '#ffc107' }}>{stats.pending}</div>
              <div className="stat-change">⏳ Manual review needed</div>
            </div>
          </div>

          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-title">
                <FaChartLine /> Fraud Distribution
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <PieChart width={400} height={300}>
                  <Pie data={pieData} cx={200} cy={150} innerRadius={60} outerRadius={100} dataKey="value" label>
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-title">
                <FaChartLine /> Claims Trend
              </div>
              <LineChart width={450} height={300} data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="claims" stroke="#667eea" strokeWidth={2} />
                <Line type="monotone" dataKey="fraud" stroke="#dc3545" strokeWidth={2} />
              </LineChart>
            </div>
          </div>

          <div className="recent-claims">
            <div className="section-header">
              <div className="section-title">
                <FaCar /> Recent Claims
              </div>
              <button onClick={() => navigate('/claims')} className="view-link">
                View All →
              </button>
            </div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Vehicle</th>
                    <th>Amount</th>
                    <th>Score</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentClaims.map(claim => (
                    <tr key={claim.id}>
                      <td>#{claim.id}</td>
                      <td>{claim.vehicle}</td>
                      <td>₹{claim.amount.toLocaleString()}</td>
                      <td>
                        <div className="score-cell">
                          <div className="progress-bar">
                            <div 
                              className={`progress-fill ${getProgressClass(claim.score)}`}
                              style={{ width: `${claim.score}%` }}
                            ></div>
                          </div>
                          <span>{claim.score}%</span>
                        </div>
                      </td>
                      <td>
                        <span className={getScoreClass(claim.score)}>
                          {claim.status === 'FRAUDULENT' && '🚨 '}
                          {claim.status === 'MEDIUM_RISK' && '⚠️ '}
                          {claim.status === 'SAFE' && '✅ '}
                          {claim.status}
                        </span>
                      </td>
                      <td>{claim.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="action-buttons">
            <button onClick={() => navigate('/upload')} className="btn-primary">
              <FaPlus style={{ marginRight: '8px' }} /> Submit New Claim
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;