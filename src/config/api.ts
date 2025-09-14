// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: `${API_BASE_URL}/auth/login`,
  REGISTER: `${API_BASE_URL}/auth/register`,
  LOGOUT: `${API_BASE_URL}/auth/logout`,
  PROFILE: `${API_BASE_URL}/auth/profile`,
  
  // Menu endpoints
  MENU: `${API_BASE_URL}/menu`,
  MENU_ITEM: (id: string) => `${API_BASE_URL}/menu/${id}`,
  
  // Order endpoints
  ORDERS: `${API_BASE_URL}/orders`,
  ORDER: (id: string) => `${API_BASE_URL}/orders/${id}`,
  CREATE_ORDER: `${API_BASE_URL}/orders`,
  
  // User endpoints
  USERS: `${API_BASE_URL}/users`,
  USER: (id: string) => `${API_BASE_URL}/users/${id}`,
  
  // Health check
  HEALTH: `${API_BASE_URL}/health`,
};

export default API_BASE_URL;
