import axios from 'axios';

// Production: uses VITE_API_URL from .env.production
// Local dev: empty string → Vite proxy handles /api → localhost:5000
const BASE_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const loginUser    = (data) => api.post('/api/users/login', data);
export const registerUser = (data) => api.post('/api/users/register', data);
export const getMe        = ()     => api.get('/api/users/me');

// Tasks
export const getTasks   = (params)   => api.get('/api/tasks', { params });
export const createTask = (data)     => api.post('/api/tasks', data);
export const updateTask = (id, data) => api.put(`/api/tasks/${id}`, data);
export const deleteTask = (id)       => api.delete(`/api/tasks/${id}`);
