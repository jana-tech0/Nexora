import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Get or create session ID
const getSessionId = () => {
  let sessionId = localStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = `session_${Date.now()}`;
    localStorage.setItem('sessionId', sessionId);
  }
  return sessionId;
};

// Add session ID to all requests
api.interceptors.request.use((config) => {
  config.headers.sessionId = getSessionId();
  return config;
});

// Handle responses and errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject('Request timeout - server is not responding');
    }
    
    if (error.response) {
      const message = error.response.data?.error || error.response.data?.message || 'Server error';
      return Promise.reject(message);
    }
    
    if (error.request) {
      return Promise.reject('Cannot connect to server - make sure backend is running');
    }
    
    return Promise.reject('Network error occurred');
  }
);

// Products API
export const getProducts = () => api.get('/products');
export const seedProducts = () => api.post('/products/seed');

// Cart API
export const getCart = () => api.get('/cart');
export const addToCart = (productId, quantity = 1) => api.post('/cart', { productId, quantity });
export const removeFromCart = (productId) => api.delete(`/cart/${productId}`);
export const updateCartItem = (productId, quantity) => api.put(`/cart/${productId}`, { quantity });

// Checkout API
export const checkout = (checkoutData) => api.post('/checkout', checkoutData);

export default api;