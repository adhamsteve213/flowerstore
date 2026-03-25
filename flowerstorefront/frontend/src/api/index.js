import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export const getImageUrl = (productId) =>
  `${API_BASE_URL}/api/products/${productId}/image`;

// ==================== AUTH ====================
export const authAPI = {
  login: (data) => api.post('/api/auth/login', data),
  register: (data) => api.post('/api/auth/register', data),
  supabaseAuth: (accessToken) => api.post('/api/auth/supabase', { accessToken }),
};

// ==================== PRODUCTS ====================
export const productAPI = {
  getAll: (page = 0, size = 12, sortBy = 'createdAt', direction = 'desc') =>
    api.get('/api/products', { params: { page, size, sortBy, direction } }),
  getById: (id) => api.get(`/api/products/${id}`),
  search: (name, page = 0, size = 12) =>
    api.get('/api/products/search', { params: { name, page, size } }),
  getByCategory: (category, page = 0, size = 12) =>
    api.get(`/api/products/category/${category}`, { params: { page, size } }),
  create: (formData) =>
    api.post('/api/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, formData) =>
    api.put(`/api/products/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id) => api.delete(`/api/products/${id}`),
};

// ==================== CART ====================
export const cartAPI = {
  get: () => api.get('/api/cart'),
  addItem: (productId, quantity = 1) =>
    api.post('/api/cart/items', { productId, quantity }),
  updateItem: (itemId, quantity) =>
    api.put(`/api/cart/items/${itemId}`, null, { params: { quantity } }),
  removeItem: (itemId) => api.delete(`/api/cart/items/${itemId}`),
  clear: () => api.delete('/api/cart'),
};

// ==================== ORDERS ====================
export const orderAPI = {
  checkout: (data) => api.post('/api/orders/checkout', data),
  confirm: (paymentIntentId) =>
    api.post(`/api/orders/confirm/${paymentIntentId}`),
  getAll: (page = 0, size = 10) =>
    api.get('/api/orders', { params: { page, size } }),
  getById: (orderId) => api.get(`/api/orders/${orderId}`),
};

// ==================== WISHLIST ====================
export const wishlistAPI = {
  get: () => api.get('/api/wishlist'),
  addItem: (productId) => api.post(`/api/wishlist/items/${productId}`),
  removeItem: (itemId) => api.delete(`/api/wishlist/items/${itemId}`),
  removeByProduct: (productId) =>
    api.delete(`/api/wishlist/items/product/${productId}`),
};

// ==================== ADMIN ====================
export const adminAPI = {
  getUsers: (page = 0, size = 20) =>
    api.get('/api/admin/users', { params: { page, size } }),
  getUser: (userId) => api.get(`/api/admin/users/${userId}`),
  updateRole: (userId, role) =>
    api.put(`/api/admin/users/${userId}/role`, { role }),
  getOrders: (page = 0, size = 20, status) =>
    api.get('/api/admin/orders', { params: { page, size, status } }),
  getOrder: (orderId) => api.get(`/api/admin/orders/${orderId}`),
  updateOrderStatus: (orderId, status) =>
    api.put(`/api/admin/orders/${orderId}/status`, null, { params: { status } }),
  getProducts: (page = 0, size = 20) =>
    api.get('/api/admin/products', { params: { page, size } }),
};

// ==================== STRIPE ====================
export const stripeAPI = {
  getConfig: () => api.get('/api/stripe/config'),
  getPaymentStatus: (paymentIntentId) =>
    api.get(`/api/stripe/payment-status/${paymentIntentId}`),
};

export default api;
