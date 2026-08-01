// Story Service API-ready layer
import { apiClient } from './apiClient';

export const storyService = {
  getHeritageStories: async () => {
    try {
      return await apiClient.get('/stories');
    } catch (error) {
      return [];
    }
  },

  getStoryById: async (id) => {
    try {
      return await apiClient.get(`/stories/${id}`);
    } catch (error) {
      return null;
    }
  },
};
