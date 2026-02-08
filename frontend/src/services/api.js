import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// User APIs
export const registerUser = (username, password) => 
  api.post('/users', { username, password });

export const loginUser = (username, password) => 
  api.post('/users/login', { username, password });

export const logoutUser = () => 
  api.post('/users/logout');

// Item APIs
export const getItems = () => 
  api.get('/items');

export const createItem = (name, price, description) => 
  api.post('/items', { name, price, description });

// Cart APIs
export const addToCart = (item_id) => 
  api.post('/carts', { item_id });

export const getCart = () => 
  api.get('/carts');

// Order APIs
export const createOrder = () => 
  api.post('/orders');

export const getOrders = () => 
  api.get('/orders');

export default api;
