import { apiClient } from '../../../services/api-client.js';

export function createAssistanceRequest(payload) {
  return apiClient.post('/requests', payload);
}

