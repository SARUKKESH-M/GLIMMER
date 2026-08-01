// Product Service API-ready layer
import { apiClient } from './apiClient';

export const productService = {
  getProducts: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      return await apiClient.get(`/products?${queryParams}`);
    } catch (error) {
      return { products: [], total: 0 };
    }
  },

  getProductById: async (id) => {
    try {
      return await apiClient.get(`/products/${id}`);
    } catch (error) {
      return null;
    }
  },

  createProduct: async (productData) => {
    return await apiClient.post('/products', productData);
  },

  updateProduct: async (id, productData) => {
    return await apiClient.put(`/products/${id}`, productData);
  },

  deleteProduct: async (id) => {
    return await apiClient.delete(`/products/${id}`);
  },
};
