import { apiClient } from './apiClient';

export const cartService = {
  getCart: async () => {
    return await apiClient.get('/cart');
  },

  addToCart: async (productId, quantity = 1) => {
    return await apiClient.post('/cart/items', {
      product_id: productId,
      quantity,
    });
  },

  updateCartItem: async (itemId, quantity) => {
    return await apiClient.put(`/cart/items/${itemId}`, {
      quantity,
    });
  },

  removeCartItem: async (itemId) => {
    return await apiClient.delete(`/cart/items/${itemId}`);
  },

  clearCart: async () => {
    return await apiClient.delete('/cart');
  },
};
