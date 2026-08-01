// Dashboard Analytics Service API-ready layer
import { apiClient } from './apiClient';

export const dashboardService = {
  getArtisanMetrics: async () => {
    try {
      return await apiClient.get('/dashboard/artisan');
    } catch (error) {
      return {
        monthlyPayout: 145000,
        growthPercentage: 12,
        activeOrdersCount: 14,
        awaitingShipmentCount: 9,
        pendingEnquiriesCount: 8,
        newEnquiriesCount: 3,
      };
    }
  },

  getBuyerSummary: async () => {
    try {
      return await apiClient.get('/dashboard/buyer');
    } catch (error) {
      return {
        activeOrdersCount: 2,
        wishlistCount: 5,
        savedStoriesCount: 3,
      };
    }
  },
};
