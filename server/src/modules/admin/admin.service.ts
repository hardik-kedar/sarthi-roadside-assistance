import { MechanicProfile } from '../mechanics/mechanic.model.js';

export async function getPendingMechanics() {
  return MechanicProfile.find({ verificationStatus: 'pending' }).select('-__v');
}

export async function verifyMechanic(mechanicId: string, payload: unknown) {
  const { status } = payload as { status?: 'verified' | 'rejected' };

  return MechanicProfile.findByIdAndUpdate(
    mechanicId,
    { verificationStatus: status ?? 'verified' },
    { new: true }
  ).select('-__v');
}

export async function getCommissionSummary() {
  return {
    grossRevenue: 0,
    commissionRevenue: 0,
    pendingPayouts: 0
  };
}

export async function getAdminAnalytics() {
  return {
    activeRequests: 0,
    verifiedMechanics: 0,
    completionRate: 0
  };
}
