import { apiClient } from '../../../services/api-client.js';

export function createPaymentOrder(payload) {
  return apiClient.post('/payments/orders', payload);
}

