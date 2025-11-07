import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me')
};

// Dashboard API
export const dashboardAPI = {
  getOverview: () => api.get('/dashboard/overview'),
  getPlatformData: (platform) => api.get(`/dashboard/platform/${platform}`)
};

// YouTube API
export const youtubeAPI = {
  getTrending: (params = {}) => api.get('/youtube/trending', { params }),
  searchVideos: (query, limit = 10) => api.get('/youtube/search', { params: { q: query, limit } }),
  getAnalytics: () => api.get('/youtube/analytics'),
  getChannelStats: (channelId) => api.get(`/youtube/channel/${channelId}`)
};

// Analytics API
export const analyticsAPI = {
  getOverview: (timeRange = '7d') => api.get('/analytics/overview', { params: { timeRange } }),
  getPlatformPerformance: () => api.get('/analytics/platform-performance'),
  getAudienceDemographics: () => api.get('/analytics/audience')
};

// Trends API
export const trendsAPI = {
  getAll: (params = {}) => api.get('/trends', { params }),
  getPredictions: () => api.get('/trends/predictions')
};

// Influencers API
export const influencersAPI = {
  getAll: (params = {}) => api.get('/influencers', { params }),
  getAnalytics: () => api.get('/influencers/analytics')
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;