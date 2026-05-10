import { apiClient } from '../../../services/api-client.js';

export function listMessages(requestId) {
  return apiClient.get(`/chat/requests/${requestId}/messages`);
}

