export const API_BASE_URL = 'http://localhost:8080/api';

export const getFraudStatus = (score) => {
  if (score <= 30) return { label: 'SAFE', color: 'low', icon: '✅' };
  if (score <= 60) return { label: 'MEDIUM RISK', color: 'medium', icon: '⚠️' };
  return { label: 'FRAUDULENT', color: 'high', icon: '🚨' };
};

// MULTIPLE DEMO CREDENTIALS - UPDATED
export const DEMO_CREDENTIALS = [
  {
    id: 1,
    name: 'John Doe (Admin)',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'ADMIN',
    avatar: '👨‍💼'
  },
  {
    id: 2,
    name: 'Jane Smith (Claims Adjuster)',
    email: 'claims@example.com',
    password: 'claims123',
    role: 'CLAIMS_ADJUSTER',
    avatar: '👩‍💼'
  },
  {
    id: 3,
    name: 'Rajesh Kumar (Insurance Agent)',
    email: 'agent@example.com',
    password: 'agent123',
    role: 'AGENT',
    avatar: '👨‍💻'
  },
  {
    id: 4,
    name: 'Priya Patel (Investigator)',
    email: 'investigator@example.com',
    password: 'invest123',
    role: 'INVESTIGATOR',
    avatar: '👩‍🔬'
  },
  {
    id: 5,
    name: 'Demo User',
    email: 'demo@example.com',
    password: 'demo123',
    role: 'USER',
    avatar: '👤'
  }
];

// Helper function to validate credentials
export const validateCredentials = (email, password) => {
  return DEMO_CREDENTIALS.find(
    cred => cred.email === email && cred.password === password
  );
};