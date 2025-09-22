import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Configure axios defaults
axios.defaults.withCredentials = true;

export const sessionAPI = {
  login: async (credentials) => {
    const response = await axios.post(`${API_BASE}/login`, credentials);
    return response.data;
  },

  logout: async () => {
    const response = await axios.post(`${API_BASE}/logout`);
    return response.data;
  },

  checkSession: async () => {
    const response = await axios.get(`${API_BASE}/session`);
    return response.data;
  }
};