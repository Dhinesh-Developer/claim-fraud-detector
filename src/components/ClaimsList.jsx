import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaSearch, FaCar, FaMoneyBillWave, FaCalendarAlt } from 'react-icons/fa';

function ClaimsList() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = async () => {
    setTimeout(() => {
      setClaims([
        { claimId: 1, vehicleNumber: 'MH01AB1234', claimAmount: 75000, fraudScore: 85, fraudStatus: 'FRAUDULENT', createdAt: '2024-01-15', type: 'Theft' },
        { claimId: 2, vehicleNumber: 'DL02CD5678', claimAmount: 12000, fraudScore: 15, fraudStatus: 'SAFE', createdAt: '2024-01-14', type: 'Accident' },
        { claimId: 3, vehicleNumber: 'KA03EF9012', claimAmount: 35000, fraudScore: 45, fraudStatus: 'MEDIUM_RISK', createdAt: '2024-01-13', type: 'Accident' },
        { claimId: 4, vehicleNumber: 'TN04GH3456', claimAmount: 52000, fraudScore: 72, fraudStatus: 'FRAUDULENT', createdAt: '2024-01-12', type: 'Fire' },
        { claimId: 5, vehicleNumber: 'GJ05IJ7890', claimAmount: 18000, fraudScore: 22, fraudStatus: 'SAFE', createdAt: '2024-01-11', type: 'Accident' },
        { claimId: 6, vehicleNumber: 'UP06KL1234', claimAmount: 45000, fraudScore: 55, fraudStatus: 'MEDIUM_RISK', createdAt: '2024-01-10', type: 'Accident' },
        { claimId: 7, vehicleNumber: 'RJ07MN5678', claimAmount: 82000, fraudScore: 91, fraudStatus: 'FRAUDULENT', createdAt: '2024-01-09', type: 'Theft' },
        { claimId: 8, vehicleNumber: 'PB08OP9012', claimAmount: 25000, fraudScore: 28, fraudStatus: 'SAFE', createdAt: '2024-01-08', type: 'Accident' },
      ]);
      setLoading(false);
    }, 500);
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'FRAUDULENT': return <span className="badge-fraud">🚨 FRAUDULENT</span>;
      case 'MEDIUM_RISK': return <span className="badge-medium">⚠️ MEDIUM RISK</span>;
      case 'SAFE': return <span className="badge-safe">✅ SAFE</span>;
      default: return <span className="badge-medium">⏳ PENDING</span>;
    }
  };

  const getProgressClass = (score) => {
    if (score > 60) return 'high';
    if (score > 30) return 'medium';
    return 'low';
  };

  const filteredClaims = claims.filter(claim =>
    claim.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    claim.claimId.toString().includes(searchTerm)
  );

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="spinner"></div>
          <p className="loading-text">Loading claims...</p>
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
              <FaCar className="logo-icon" />
              <div>
                <div className="logo-title">All Claims</div>
                <div className="logo-subtitle">View and manage insurance claims</div>
              </div>
            </div>
            <button onClick={() => navigate('/dashboard')} className="btn-secondary">
              <FaArrowLeft style={{ marginRight: '8px' }} /> Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      <div className="main-content">
        <div className="container">
          <div className="recent-claims">
            <div className="section-header">
              <div className="section-title">
                <FaSearch /> Search Claims
              </div>
              <input
                type="text"
                placeholder="Search by vehicle number or claim ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{ width: '300px' }}
              />
            </div>

            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Claim ID</th>
                    <th>Vehicle</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Score</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClaims.map(claim => (
                    <tr key={claim.claimId}>
                      <td>#{claim.claimId}</td>
                      <td><strong>{claim.vehicleNumber}</strong></td>
                      <td>₹{claim.claimAmount.toLocaleString()}</td>
                      <td>{claim.type}</td>
                      <td>
                        <div className="score-cell">
                          <div className="progress-bar">
                            <div 
                              className={`progress-fill ${getProgressClass(claim.fraudScore)}`}
                              style={{ width: `${claim.fraudScore}%` }}
                            ></div>
                          </div>
                          <span>{claim.fraudScore}%</span>
                        </div>
                      </td>
                      <td>{getStatusBadge(claim.fraudStatus)}</td>
                      <td>{claim.createdAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredClaims.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                No claims found matching your search.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClaimsList;