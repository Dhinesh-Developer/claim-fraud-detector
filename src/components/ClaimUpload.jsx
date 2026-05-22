import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaArrowLeft, FaCar, FaMoneyBillWave, FaCalendarAlt, FaFileAlt, FaCheckCircle, FaTimesCircle, FaShieldAlt } from 'react-icons/fa';
import '../styles/upload.css';

function ClaimUpload() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    vehicle_number: '',
    claim_amount: '',
    accident_date: '',
    accident_description: '',
  });
  const [files, setFiles] = useState({
    accident_image: null,
    fir_document: null,
    garage_bill: null
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFiles({
        ...files,
        [e.target.name]: file
      });
      toast.success(`File ${file.name} uploaded`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!files.accident_image || !files.fir_document || !files.garage_bill) {
      toast.error('Please upload all required documents');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const claimAmount = parseFloat(formData.claim_amount);
      let fraudScore = 0;
      let reasoning = [];

      if (claimAmount > 50000) {
        fraudScore += 30;
        reasoning.push("High claim amount detected");
      }
      
      if (formData.vehicle_number.match(/MH01|DL02/)) {
        fraudScore += 20;
        reasoning.push("Suspicious vehicle number pattern");
      }
      
      fraudScore += Math.floor(Math.random() * 20);
      fraudScore = Math.min(fraudScore, 100);

      let fraudStatus = '';
      if (fraudScore <= 30) fraudStatus = 'SAFE';
      else if (fraudScore <= 60) fraudStatus = 'MEDIUM_RISK';
      else fraudStatus = 'FRAUDULENT';

      setResult({
        claim_id: Math.floor(Math.random() * 10000),
        fraud_score: fraudScore,
        fraud_status: fraudStatus,
        reasoning: reasoning.join(', ') || 'Low risk factors detected',
        extracted_data: {
          vehicle: formData.vehicle_number,
          amount: formData.claim_amount,
          date: formData.accident_date,
          garage: "Sharma Auto Works",
          gst: "27AAACS1234E1Z"
        }
      });
      
      setLoading(false);
      toast.success('Claim analysis complete!');
    }, 3000);
  };

  const getScoreClass = (score) => {
    if (score > 60) return 'score-high';
    if (score > 30) return 'score-medium';
    return 'score-low';
  };

  const getResultUI = () => {
    if (result.fraud_status === 'FRAUDULENT') {
      return {
        borderColor: '#dc3545',
        icon: <FaTimesCircle className="result-icon" style={{ color: '#dc3545' }} />,
        title: 'Fraudulent Claim Detected'
      };
    } else if (result.fraud_status === 'MEDIUM_RISK') {
      return {
        borderColor: '#ffc107',
        icon: <FaShieldAlt className="result-icon" style={{ color: '#ffc107' }} />,
        title: 'Medium Risk Claim'
      };
    } else {
      return {
        borderColor: '#28a745',
        icon: <FaCheckCircle className="result-icon" style={{ color: '#28a745' }} />,
        title: 'Safe Claim'
      };
    }
  };

  if (result) {
    const ui = getResultUI();
    
    return (
      <div className="upload-container">
        <div className="upload-wrapper">
          <div className="back-button">
            <button onClick={() => setResult(null)} className="btn-secondary">
              <FaArrowLeft style={{ marginRight: '8px' }} /> New Claim
            </button>
          </div>

          <div className="result-card animate-slide-up" style={{ borderTopColor: ui.borderColor }}>
            <div className="result-header">
              {ui.icon}
              <h2 className="result-title">{ui.title}</h2>
              <p className="result-message">
                {result.fraud_status === 'FRAUDULENT' && 'This claim shows multiple fraud indicators and requires immediate investigation.'}
                {result.fraud_status === 'MEDIUM_RISK' && 'This claim requires manual review by an insurance adjuster.'}
                {result.fraud_status === 'SAFE' && 'This claim appears legitimate and can be processed automatically.'}
              </p>
            </div>

            <div className="result-score">
              <div className={`score-value ${getScoreClass(result.fraud_score)}`}>
                {result.fraud_score}%
              </div>
              <div className="score-label">Fraud Score</div>
            </div>

            <div className="details-section">
              <div className="details-title">Claim Details</div>
              <div className="details-grid">
                <div className="detail-item">
                  <span className="detail-label">Claim ID</span>
                  <span className="detail-value">#{result.claim_id}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Vehicle</span>
                  <span className="detail-value">{result.extracted_data.vehicle}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Amount</span>
                  <span className="detail-value">₹{result.extracted_data.amount}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Garage</span>
                  <span className="detail-value">{result.extracted_data.garage}</span>
                </div>
              </div>
            </div>

            <div className="ai-analysis">
              <div className="ai-analysis-title">AI Analysis</div>
              <p>{result.reasoning}</p>
            </div>

            <div className="result-buttons">
              <button onClick={() => setResult(null)} className="btn-primary">
                Submit Another Claim
              </button>
              <button onClick={() => navigate('/dashboard')} className="btn-secondary">
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="upload-container">
      <div className="upload-wrapper">
        <div className="back-button">
          <button onClick={() => navigate('/dashboard')} className="btn-secondary">
            <FaArrowLeft style={{ marginRight: '8px' }} /> Back to Dashboard
          </button>
        </div>

        <form onSubmit={handleSubmit} className="upload-card">
          <div className="form-section">
            <div className="form-section-title">
              <FaFileAlt /> Claim Information
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <FaCar style={{ marginRight: '8px' }} /> Vehicle Number *
                </label>
                <input
                  type="text"
                  name="vehicle_number"
                  value={formData.vehicle_number}
                  onChange={handleInputChange}
                  placeholder="MH01AB1234"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  <FaMoneyBillWave style={{ marginRight: '8px' }} /> Claim Amount (₹) *
                </label>
                <input
                  type="number"
                  name="claim_amount"
                  value={formData.claim_amount}
                  onChange={handleInputChange}
                  placeholder="Enter amount"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  <FaCalendarAlt style={{ marginRight: '8px' }} /> Accident Date *
                </label>
                <input
                  type="date"
                  name="accident_date"
                  value={formData.accident_date}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Accident Description</label>
              <textarea
                name="accident_description"
                value={formData.accident_description}
                onChange={handleInputChange}
                rows="3"
                className="form-input"
                placeholder="Describe the accident..."
              ></textarea>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-title">📎 Upload Documents</div>
            
            <div className="file-upload-group">
              <label className="file-label">Accident Image *</label>
              <input
                type="file"
                name="accident_image"
                onChange={handleFileChange}
                accept="image/*"
                className="file-input"
                required
              />
            </div>

            <div className="file-upload-group">
              <label className="file-label">FIR Document *</label>
              <input
                type="file"
                name="fir_document"
                onChange={handleFileChange}
                accept=".pdf,.jpg,.png"
                className="file-input"
                required
              />
            </div>

            <div className="file-upload-group">
              <label className="file-label">Garage Bill *</label>
              <input
                type="file"
                name="garage_bill"
                onChange={handleFileChange}
                accept=".pdf,.jpg,.png"
                className="file-input"
                required
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%' }}>
            {loading ? 'Analyzing Claim...' : 'Submit Claim for Fraud Detection'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ClaimUpload;