import apiClient from "../../../services/api-client";

export async function fetchMechanicProfile() {
  const response = await apiClient.get("/mechanics/me");
  return response.data?.data || response.data?.mechanic || response.data;
}

export async function updateMechanicAvailability(availability) {
  const response = await apiClient.patch("/mechanics/availability", availability);
  return response.data?.data || response.data;
}

export async function updateMechanicLocation(location) {
  const response = await apiClient.patch("/mechanics/location", location);
  return response.data?.data || response.data;
}

export async function fetchMechanicJobs() {
  const response =
    await apiClient.get(
      "/mechanics/requests"
    );

  return (
    response.data?.data ||
    response.data?.requests ||
    response.data ||
    []
  );
}

export async function acceptJob(requestId) {
  const response = await apiClient.post(`/requests/${requestId}/accept`);
  return response.data?.data || response.data;
}

export async function rejectJob(requestId) {
  const response = await apiClient.post(`/requests/${requestId}/reject`);
  return response.data?.data || response.data;
}

export async function updateJobStatus(requestId, status) {
  const response = await apiClient.patch(`/requests/${requestId}/status`, { status });
  return response.data?.data || response.data;
}

export async function completeJob(requestId) {
  const response = await apiClient.post(`/requests/${requestId}/complete`);
  return response.data?.data || response.data;
}

export async function fetchMechanicEarnings() {
  try {
    const profile = await fetchMechanicProfile();
    return normalizeEarnings(profile);
  } catch {
    return getDemoEarnings();
  }
}

export async function fetchMechanicSubscription() {
  return {
    plan: "Sarthi Pro",
    status: "active",
    renewalDate: "2026-06-01",
    monthlyFee: 499,
    benefits: ["Priority jobs", "Lower commission", "Analytics access"],
  };
}

function normalizeEarnings(profile = {}) {
  const earnings = profile.earnings || {};

  return {
    today: earnings.today || 1850,
    weekly: earnings.weekly || 12400,
    monthly: earnings.monthly || 48200,
    completedJobs: earnings.completedJobs || 37,
    commission: {
      gross: earnings.totalEarned || 52000,
      platformFee: 3800,
      net: earnings.totalEarned ? earnings.totalEarned - 3800 : 48200,
    },
    withdrawals: [
      { id: "WD-4021", amount: 7200, date: "17 May", status: "Processed" },
      { id: "WD-3988", amount: 6400, date: "10 May", status: "Processed" },
      { id: "WD-3920", amount: 5100, date: "03 May", status: "Pending" },
    ],
  };
}

function getDemoEarnings() {
  return normalizeEarnings();
}

export function getDemoJobs() {
  return [
    {
      _id: "job-1",
      issueType: "flat_tire",
      status: "broadcasted",
      userName: "Aarav Mehta",
      userPhone: "+91 90000 10001",
      userAddress: "NH 48, near Cyber Hub",
      distanceKm: 2.8,
      etaMinutes: 9,
      fareEstimate: 650,
      emergencyPriority: true,
    },
    {
      _id: "job-2",
      issueType: "battery_dead",
      status: "broadcasted",
      userName: "Priya Nair",
      userPhone: "+91 90000 10002",
      userAddress: "MG Road service lane",
      distanceKm: 4.4,
      etaMinutes: 14,
      fareEstimate: 900,
      emergencyPriority: false,
    },
    {
      _id: "job-3",
      issueType: "towing",
      status: "accepted",
      userName: "Kabir Singh",
      userPhone: "+91 90000 10003",
      userAddress: "Airport road exit 3",
      distanceKm: 6.1,
      etaMinutes: 18,
      fareEstimate: 2200,
      emergencyPriority: true,
    },
  ];
}
