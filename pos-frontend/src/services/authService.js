import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  login: async (email, password) => {
    const response = await API.post('/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('authUser', JSON.stringify(response.data.user));
      localStorage.setItem('authRole', response.data.role);
      API.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    return response.data;
  },

  logout: async () => {
    await API.post('/logout');
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    localStorage.removeItem('authRole');
    delete API.defaults.headers.common['Authorization'];
  },
};

// Admin Auth Service
export const adminAuthService = {
  login: async (email, password) => {
    const response = await API.post('/admin/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('authUser', JSON.stringify(response.data.user));
      localStorage.setItem('authRole', response.data.user.role || 'admin');
      API.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    return response.data;
  },

  register: async (name, email, password) => {
    const response = await API.post('/admin/register', { name, email, password });
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('authUser', JSON.stringify(response.data.user));
      localStorage.setItem('authRole', response.data.user.role || 'admin');
      API.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    return response.data;
  },

  logout: async () => {
    await API.post('/admin/logout');
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    localStorage.removeItem('authRole');
    delete API.defaults.headers.common['Authorization'];
  },

  getMe: async () => {
    const response = await API.get('/admin/me');
    return response.data;
  },
};

// Customer Auth Service
export const customerAuthService = {
  login: async (email, password) => {
    const response = await API.post('/customer/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('authUser', JSON.stringify(response.data.customer));
      localStorage.setItem('authRole', 'customer');
      API.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    return response.data;
  },

  register: async (name, email, password, phone = '', address = '') => {
    const response = await API.post('/customer/register', {
      name,
      email,
      password,
      phone,
      address,
      customer_type: 'retail',
    });
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('authUser', JSON.stringify(response.data.customer));
      localStorage.setItem('authRole', 'customer');
      API.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    return response.data;
  },

  logout: async () => {
    await API.post('/customer/logout');
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    localStorage.removeItem('authRole');
    delete API.defaults.headers.common['Authorization'];
  },

  getMe: async () => {
    const response = await API.get('/customer/me');
    return response.data;
  },
};

// Initialize token if exists
const authToken = localStorage.getItem('authToken');
if (authToken) {
  API.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
}

export default API;
