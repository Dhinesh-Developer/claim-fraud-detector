import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const claimAPI = {
  submitClaim: (claimData) => api.post('/claims/submit', claimData),
  getAllClaims: () => api.get('/claims/all'),
  getDashboardStats: () => api.get('/claims/dashboard'),
};

export default api;