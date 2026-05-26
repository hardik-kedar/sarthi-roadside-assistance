import apiClient from "../../../services/api-client";

export async function getUserProfile() {
  const response = await apiClient.get("/users/me");
  return response.data?.data || response.data?.user || response.data;
}

export async function updateUserProfile(payload) {
  const response = await apiClient.patch("/users/me", payload);
  return response.data?.data || response.data;
}

export async function createAssistanceRequest(payload) {
  const response = await apiClient.post("/requests", payload);
  return response.data?.data || response.data?.request || response.data;
}

export async function getAssistanceRequest(requestId) {
  const response = await apiClient.get(`/requests/${requestId}`);
  return response.data?.data || response.data?.request || response.data;
}

export async function cancelAssistanceRequest(requestId, cancellationReason) {
  const response = await apiClient.patch(`/requests/${requestId}/status`, {
    status: "cancelled",
    cancellationReason,
  });
  return response.data?.data || response.data;
}

export async function getNearbyMechanics({ latitude, longitude, radiusKm = 10, skill }) {
  const response = await apiClient.get("/mechanics/nearby", {
    params: {
      latitude,
      longitude,
      radiusKm,
      ...(skill ? { skill } : {}),
    },
  });
  const data = response.data?.data || response.data;
  return {
    map: data?.map || [],
    list: data?.list || (Array.isArray(data) ? data : []),
  };
}
