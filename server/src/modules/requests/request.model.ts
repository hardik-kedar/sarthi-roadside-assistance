import mongoose from 'mongoose';

import { REQUEST_STATUSES } from './request.constants.js';

const assistanceRequestSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    mechanicId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    sosEventId: { type: mongoose.Schema.Types.ObjectId, ref: 'SosEvent', index: true },
    issueType: {
      type: String,
      enum: ['flat_tire', 'battery_dead', 'fuel_empty', 'engine_issue', 'towing', 'other'],
      required: true,
      index: true
    },
    issueDescription: { type: String, trim: true },
    userLocation: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    },
    userAddress: { type: String, trim: true },
    destination: {
      location: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number] }
      },
      address: { type: String, trim: true }
    },
    status: {
      type: String,
      enum: Object.values(REQUEST_STATUSES),
      default: REQUEST_STATUSES.PENDING,
      index: true
    },
    rejectedMechanicIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    matching: {
      radiusKm: { type: Number, default: 5 },
      notifiedMechanicIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
      noMechanicFound: { type: Boolean, default: false },
      broadcastedAt: { type: Date },
      expiresAt: { type: Date }
    },
    safety: {
      emergencyContactsNotified: { type: Boolean, default: false },
      towingEscalationRequired: { type: Boolean, default: false },
      towingEscalatedAt: { type: Date }
    },
    acceptedAt: { type: Date },
    mechanicEnRouteAt: { type: Date },
    arrivedAt: { type: Date },
    inServiceAt: { type: Date },
    completedAt: { type: Date },
    cancelledAt: { type: Date },
    cancellationReason: { type: String, trim: true },
    estimatedArrivalAt: { type: Date },
    etaMinutes: { type: Number },
    pricingEstimate: {
      currency: { type: String, default: 'INR' },
      minAmount: { type: Number, default: 0 },
      maxAmount: { type: Number, default: 0 },
      note: { type: String, default: 'Pricing estimate placeholder' }
    },
    paymentStatus: {
      type: String,
      enum: ['not_started', 'pending', 'paid', 'failed', 'refunded'],
      default: 'not_started',
      index: true
    },
    commission: {
      estimatedPlatformFee: { type: Number, default: 0 },
      mechanicPayoutEstimate: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

assistanceRequestSchema.index({ userLocation: '2dsphere' });
assistanceRequestSchema.index({ userId: 1, status: 1, createdAt: -1 });
assistanceRequestSchema.index({ mechanicId: 1, status: 1, createdAt: -1 });

export const AssistanceRequest = mongoose.model('AssistanceRequest', assistanceRequestSchema);
