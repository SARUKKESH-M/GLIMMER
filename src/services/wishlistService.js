import { apiClient } from './apiClient';

export const wishlistService = {
  getWishlist: async () => {
    return await apiClient.get('/wishlist');
  },

  addToWishlist: async (productId) => {
    return await apiClient.post(`/wishlist/${productId}`);
  },

  removeFromWishlist: async (productId) => {
    return await apiClient.delete(`/wishlist/${productId}`);
  },
};
