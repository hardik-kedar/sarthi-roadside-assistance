import { apiClient } from '../../../services/api-client.js';

export function rateRequest(requestId, payload) {
  return apiClient.post(`/reviews/requests/${requestId}`, payload);
}
