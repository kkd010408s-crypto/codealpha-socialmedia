// Import axios for API calls
import axios from 'axios';

// Base URL for backend API
const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API calls
export const register = (userData) => api.post('/auth/register', userData);
export const login = (userData) => api.post('/auth/login', userData);

// Post API calls
export const createPost = (postData) => api.post('/posts', postData);
export const getAllPosts = () => api.get('/posts');
export const likePost = (postId) => api.put(`/posts/${postId}/like`);
export const addComment = (postId, commentData) => api.post(`/posts/${postId}/comments`, commentData);
export const deletePost = (postId) => api.delete(`/posts/${postId}`);
export const editPost = (postId, postData) => api.put(`/posts/${postId}`, postData);

// User API calls
export const getUserProfile = (userId) => api.get(`/users/${userId}`);

export default api;
