import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
});

const authToken = localStorage.getItem('authToken');
if (authToken) {
  API.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
}

export const productService = {
  // Get all products
  getAll: async () => {
    const response = await API.get('/products', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    return response.data;
  },

  // Get single product
  getById: async (id) => {
    const response = await API.get(`/products/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    return response.data;
  },

  // Create product with image
  create: async (productData) => {
    const formData = new FormData();
    formData.append('name', productData.name);
    formData.append('description', productData.description || '');
    formData.append('sku', productData.sku);
    formData.append('barcode', productData.barcode || '');
    formData.append('price', productData.price);
    formData.append('cost_price', productData.cost_price || '');
    formData.append('quantity', productData.quantity);
    formData.append('min_stock_level', productData.min_stock_level || 10);
    formData.append('category_id', productData.category_id);
    formData.append('is_active', productData.is_active ? 1 : 0);

    if (productData.image) {
      formData.append('image', productData.image);
    }

    const response = await API.post('/products', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    return response.data;
  },

  // Update product
  update: async (id, productData) => {
    const formData = new FormData();
    formData.append('name', productData.name);
    formData.append('description', productData.description || '');
    formData.append('sku', productData.sku);
    formData.append('barcode', productData.barcode || '');
    formData.append('price', productData.price);
    formData.append('cost_price', productData.cost_price || '');
    formData.append('quantity', productData.quantity);
    formData.append('min_stock_level', productData.min_stock_level || 10);
    formData.append('category_id', productData.category_id);
    formData.append('is_active', productData.is_active ? 1 : 0);

    if (productData.image && productData.image instanceof File) {
      formData.append('image', productData.image);
    }

    const response = await API.post(`/products/${id}?_method=PUT`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    return response.data;
  },

  // Delete product
  delete: async (id) => {
    const response = await API.delete(`/products/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    return response.data;
  },
};

export const categoryService = {
  getAll: async () => {
    const response = await API.get('/categories', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    return response.data;
  },

  create: async (name, description = '') => {
    const response = await API.post('/categories', { name, description }, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    return response.data;
  },

  update: async (id, name, description = '') => {
    const response = await API.put(`/categories/${id}`, { name, description }, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    return response.data;
  },

  delete: async (id) => {
    const response = await API.delete(`/categories/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      },
    });
    return response.data;
  },
};

export default API;
