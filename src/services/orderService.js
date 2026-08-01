import { apiClient } from './apiClient';

export const orderService = {
  createOrder: async (orderPayload) => {
    return await apiClient.post('/orders', orderPayload);
  },

  getOrders: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const endpoint = query ? `/orders?${query}` : '/orders';
    return await apiClient.get(endpoint);
  },

  getOrderDetails: async (orderId) => {
    return await apiClient.get(`/orders/${orderId}`);
  },

  updateOrderStatus: async (orderId, status, trackingNumber = null) => {
    const payload = { status };
    if (trackingNumber) {
      payload.tracking_number = trackingNumber;
    }
    return await apiClient.put(`/orders/${orderId}/status`, payload);
  },

  cancelOrder: async (orderId) => {
    return await apiClient.delete(`/orders/${orderId}`);
  },
};
