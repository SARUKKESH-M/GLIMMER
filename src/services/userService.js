// User Service API-ready layer
import { apiClient } from './apiClient';

export const userService = {
  getProfile: async () => {
    try {
      return await apiClient.get('/users/profile');
    } catch (error) {
      return null;
    }
  },

  updateProfile: async (profileData) => {
    try {
      return await apiClient.put('/users/profile', profileData);
    } catch (error) {
      return profileData;
    }
  },
};
