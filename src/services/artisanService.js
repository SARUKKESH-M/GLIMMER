// Artisan Service API-ready layer
import { apiClient } from './apiClient';

export const artisanService = {
  getArtisans: async () => {
    try {
      return await apiClient.get('/artisans');
    } catch (error) {
      return [];
    }
  },

  getArtisanById: async (id) => {
    try {
      return await apiClient.get(`/artisans/${id}`);
    } catch (error) {
      return null;
    }
  },

  updateLineageStory: async (artisanId, storyData) => {
    try {
      return await apiClient.put(`/artisans/${artisanId}/story`, storyData);
    } catch (error) {
      return storyData;
    }
  },

  onboardArtisan: async (onboardingData) => {
    try {
      return await apiClient.post('/artisans/onboard', onboardingData);
    } catch (error) {
      return onboardingData;
    }
  },
};
