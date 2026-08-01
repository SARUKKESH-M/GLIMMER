import { apiClient } from './apiClient';

export const notificationService = {
  getNotifications: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const endpoint = query ? `/notifications?${query}` : '/notifications';
    return await apiClient.get(endpoint);
  },

  markAsRead: async (notificationId) => {
    return await apiClient.put(`/notifications/${notificationId}/read`);
  },

  markAllAsRead: async () => {
    return await apiClient.put('/notifications/read-all');
  },
};
