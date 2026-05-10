import { Types } from 'mongoose';

import { MechanicProfile } from '../mechanics/mechanic.model.js';
import { toGeoPoint } from '../../types/geojson.js';
import { ApiError } from '../../utils/api-error.js';
import { realtimePublisher } from '../../realtime/realtime-events.js';
import { findNearbyMechanics } from '../mechanics/mechanic.service.js';
import { AssistanceRequest } from './request.model.js';
import {
  ACTIVE_REQUEST_STATUSES,
  MECHANIC_STATUS_TRANSITIONS,
  REQUEST_STATUSES,
  type AssistanceRequestStatus
} from './request.constants.js';
import {
  handleNoMechanicFoundFallback,
  notifyEmergencyContactsForRequest,
  escalateTowingFallback
} from './request-safety.service.js';
import { scheduleRequestTimeout } from './request-timeout.service.js';

interface RequestActor {
  id: string;
  role: 'user' | 'mechanic' | 'admin';
}

interface CreateRequestPayload {
  issueType: string;
  issueDescription?: string;
  sosEventId?: string;
  userLocation: { latitude: number; longitude: number };
  userAddress?: string;
  destination?: { latitude: number; longitude: number; address?: string };
  preferredSkill?: string;
  radiusKm?: number;
}

export async function createAssistanceRequest(userId: string, payload: CreateRequestPayload) {
  await enforceActiveRequestLimit(userId);

  const radiusKm = payload.radiusKm ?? 5;
  const destination = payload.destination
    ? {
        location: toGeoPoint(payload.destination.latitude, payload.destination.longitude),
        address: payload.destination.address
      }
    : undefined;

  const request = await AssistanceRequest.create({
    userId,
    sosEventId: payload.sosEventId,
    issueType: payload.issueType,
    issueDescription: payload.issueDescription,
    userLocation: toGeoPoint(payload.userLocation.latitude, payload.userLocation.longitude),
    userAddress: payload.userAddress,
    destination,
    status: REQUEST_STATUSES.PENDING,
    matching: {
      radiusKm,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000)
    },
    pricingEstimate: getPricingEstimatePlaceholder(payload.issueType)
  });

  await notifyEmergencyContactsForRequest(request._id.toString(), userId);
  await scheduleRequestTimeout(request._id.toString());

  const nearby = await findNearbyMechanics({
    latitude: payload.userLocation.latitude,
    longitude: payload.userLocation.longitude,
    radiusKm,
    skill: payload.preferredSkill
  });

  const notifiedMechanicIds = nearby.list.map((mechanic) => mechanic.mechanicId);
  const nextStatus = notifiedMechanicIds.length > 0 ? REQUEST_STATUSES.BROADCASTED : REQUEST_STATUSES.PENDING;

  const updatedRequest = await AssistanceRequest.findByIdAndUpdate(
    request._id,
    {
      status: nextStatus,
      'matching.notifiedMechanicIds': notifiedMechanicIds,
      'matching.noMechanicFound': notifiedMechanicIds.length === 0,
      'matching.broadcastedAt': notifiedMechanicIds.length > 0 ? new Date() : undefined
    },
    { new: true }
  ).select('-__v');

  if (notifiedMechanicIds.length === 0) {
    await handleNoMechanicFoundFallback(request._id.toString());
  }

  for (const mechanicId of notifiedMechanicIds) {
    realtimePublisher.emitToMechanic(mechanicId.toString(), 'request:alert', {
      requestId: request._id.toString(),
      issueType: payload.issueType,
      userLocation: request.userLocation,
      distanceContext: 'nearby'
    });
  }

  realtimePublisher.emitToUser(userId, 'request:broadcasted', {
    requestId: request._id.toString(),
    mechanicCount: notifiedMechanicIds.length
  });

  return updatedRequest;
}

export async function getAssistanceRequest(requestId: string, actor: RequestActor) {
  const request = await AssistanceRequest.findById(requestId).select('-__v');

  if (!request) {
    throw new ApiError(404, 'Assistance request not found');
  }

  assertCanViewRequest(request, actor);

  return request;
}

export async function acceptAssistanceRequest(requestId: string, mechanicUserId: string) {
  const mechanic = await MechanicProfile.findOne({ userId: mechanicUserId }).select('verificationStatus availability');

  if (!mechanic || mechanic.verificationStatus !== 'verified') {
    throw new ApiError(403, 'Only verified mechanics can accept requests');
  }

  if (!mechanic.availability?.isOnline) {
    throw new ApiError(409, 'Mechanic must be online to accept requests');
  }

  const request = await AssistanceRequest.findOneAndUpdate(
    {
      _id: requestId,
      status: { $in: [REQUEST_STATUSES.PENDING, REQUEST_STATUSES.BROADCASTED] },
      mechanicId: { $exists: false },
      rejectedMechanicIds: { $ne: new Types.ObjectId(mechanicUserId) }
    },
    {
      mechanicId: mechanicUserId,
      status: REQUEST_STATUSES.ACCEPTED,
      acceptedAt: new Date(),
      etaMinutes: 15,
      estimatedArrivalAt: new Date(Date.now() + 15 * 60 * 1000)
    },
    { new: true }
  ).select('-__v');

  if (!request) {
    throw new ApiError(409, 'Request is no longer available');
  }

  realtimePublisher.emitToUser(request.userId.toString(), 'request:accepted', {
    requestId,
    mechanicId: mechanicUserId,
    etaMinutes: request.etaMinutes
  });
  realtimePublisher.emitToRequest(requestId, 'request:accepted', { mechanicId: mechanicUserId });

  return request;
}

export async function rejectAssistanceRequest(requestId: string, mechanicUserId: string) {
  const request = await AssistanceRequest.findOneAndUpdate(
    {
      _id: requestId,
      status: { $in: [REQUEST_STATUSES.PENDING, REQUEST_STATUSES.BROADCASTED] },
      mechanicId: { $exists: false }
    },
    {
      $addToSet: { rejectedMechanicIds: mechanicUserId }
    },
    { new: true }
  ).select('-__v');

  if (!request) {
    throw new ApiError(409, 'Request cannot be rejected in its current state');
  }

  realtimePublisher.emitToRequest(requestId, 'request:rejected', { mechanicId: mechanicUserId });

  return request;
}

export async function updateAssistanceRequestStatus(
  requestId: string,
  actor: RequestActor,
  status: AssistanceRequestStatus,
  options: { etaMinutes?: number; cancellationReason?: string } = {}
) {
  const request = await AssistanceRequest.findById(requestId);

  if (!request) {
    throw new ApiError(404, 'Assistance request not found');
  }

  assertCanUpdateRequest(request, actor);
  assertValidTransition(request.status, status);

  const update: Record<string, unknown> = { status };

  if (status === REQUEST_STATUSES.MECHANIC_EN_ROUTE) update.mechanicEnRouteAt = new Date();
  if (status === REQUEST_STATUSES.ARRIVED) update.arrivedAt = new Date();
  if (status === REQUEST_STATUSES.IN_SERVICE) update.inServiceAt = new Date();
  if (status === REQUEST_STATUSES.COMPLETED) update.completedAt = new Date();
  if (status === REQUEST_STATUSES.CANCELLED) {
    update.cancelledAt = new Date();
    update.cancellationReason = options.cancellationReason;
  }
  if (options.etaMinutes) {
    update.etaMinutes = options.etaMinutes;
    update.estimatedArrivalAt = new Date(Date.now() + options.etaMinutes * 60 * 1000);
  }

  const updatedRequest = await AssistanceRequest.findByIdAndUpdate(requestId, update, { new: true }).select('-__v');

  if (!updatedRequest) {
    throw new ApiError(404, 'Assistance request not found');
  }

  realtimePublisher.emitToRequest(requestId, 'request:status_updated', {
    requestId,
    status,
    etaMinutes: options.etaMinutes
  });
  realtimePublisher.emitToUser(updatedRequest.userId.toString(), 'request:status_updated', {
    requestId,
    status,
    etaMinutes: options.etaMinutes
  });

  if (options.etaMinutes && updatedRequest.mechanicId) {
    realtimePublisher.emitToMechanic(updatedRequest.mechanicId.toString(), 'request:eta_updated', {
      requestId,
      etaMinutes: options.etaMinutes
    });
  }

  return updatedRequest;
}

export async function completeAssistanceRequest(requestId: string, mechanicUserId: string) {
  return updateAssistanceRequestStatus(
    requestId,
    { id: mechanicUserId, role: 'mechanic' },
    REQUEST_STATUSES.COMPLETED
  );
}

export async function escalateRequestToTowing(requestId: string, actor: RequestActor) {
  const request = await getAssistanceRequest(requestId, actor);

  if (actor.role !== 'admin' && request.userId.toString() !== actor.id) {
    throw new ApiError(403, 'Forbidden');
  }

  await escalateTowingFallback(requestId);

  return AssistanceRequest.findByIdAndUpdate(
    requestId,
    {
      'safety.towingEscalationRequired': true,
      'safety.towingEscalatedAt': new Date()
    },
    { new: true }
  ).select('-__v');
}

async function enforceActiveRequestLimit(userId: string) {
  const activeRequest = await AssistanceRequest.findOne({
    userId,
    status: { $in: ACTIVE_REQUEST_STATUSES }
  }).select('_id');

  if (activeRequest) {
    throw new ApiError(409, 'User already has an active assistance request');
  }
}

function assertCanViewRequest(request: { userId: unknown; mechanicId?: unknown }, actor: RequestActor) {
  if (actor.role === 'admin') return;
  if (actor.role === 'user' && request.userId?.toString() === actor.id) return;
  if (actor.role === 'mechanic' && request.mechanicId?.toString() === actor.id) return;

  throw new ApiError(403, 'Forbidden');
}

function assertCanUpdateRequest(request: { mechanicId?: unknown }, actor: RequestActor) {
  if (actor.role === 'admin') return;
  if (actor.role === 'mechanic' && request.mechanicId?.toString() === actor.id) return;

  throw new ApiError(403, 'Forbidden');
}

function assertValidTransition(currentStatus: string, nextStatus: AssistanceRequestStatus) {
  if (nextStatus === REQUEST_STATUSES.CANCELLED) return;

  const allowed = MECHANIC_STATUS_TRANSITIONS[currentStatus] ?? [];

  if (!allowed.includes(nextStatus)) {
    throw new ApiError(409, `Cannot transition request from ${currentStatus} to ${nextStatus}`);
  }
}

function getPricingEstimatePlaceholder(issueType: string) {
  const defaults: Record<string, { minAmount: number; maxAmount: number }> = {
    flat_tire: { minAmount: 300, maxAmount: 800 },
    battery_dead: { minAmount: 400, maxAmount: 1200 },
    fuel_empty: { minAmount: 200, maxAmount: 700 },
    engine_issue: { minAmount: 600, maxAmount: 2000 },
    towing: { minAmount: 1000, maxAmount: 3500 },
    other: { minAmount: 300, maxAmount: 1500 }
  };

  return {
    currency: 'INR',
    ...(defaults[issueType] ?? defaults.other),
    note: 'Final pricing to be confirmed after inspection'
  };
}
