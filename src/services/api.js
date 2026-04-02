const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper to get auth token
const getToken = () => localStorage.getItem('token');

// Generic fetch wrapper
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() && { Authorization: `Bearer ${getToken()}` }),
      ...options.headers,
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth APIs
export const authAPI = {
  register: (userData) => apiRequest('/auth/register', { method: 'POST', body: userData }),
  login: (credentials) => apiRequest('/auth/login', { method: 'POST', body: credentials }),
  getProfile: () => apiRequest('/auth/profile'),
  updateProfile: (data) => apiRequest('/auth/profile', { method: 'PUT', body: data }),
};

// Resources APIs
export const resourceAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/resources?${queryString}`);
  },
  getById: (id) => apiRequest(`/resources/${id}`),
  create: (data) => apiRequest('/resources', { method: 'POST', body: data }),
  update: (id, data) => apiRequest(`/resources/${id}`, { method: 'PUT', body: data }),
  delete: (id) => apiRequest(`/resources/${id}`, { method: 'DELETE' }),
  save: (id) => apiRequest(`/resources/save/${id}`, { method: 'POST' }),
  getSaved: () => apiRequest('/resources/saved'),
  getSubjects: () => apiRequest('/resources/subjects'),
};

// Announcements APIs
export const announcementAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/announcements?${queryString}`);
  },
  getById: (id) => apiRequest(`/announcements/${id}`),
  create: (data) => apiRequest('/announcements', { method: 'POST', body: data }),
  delete: (id) => apiRequest(`/announcements/${id}`, { method: 'DELETE' }),
};

// Dashboard APIs
export const dashboardAPI = {
  getStudent: () => apiRequest('/dashboard/student'),
  getAdmin: () => apiRequest('/dashboard/admin'),
};

export default apiRequest;
