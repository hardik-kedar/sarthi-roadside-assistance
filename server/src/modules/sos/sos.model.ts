import mongoose from 'mongoose';

const sosEventSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'AssistanceRequest', index: true },
    status: {
      type: String,
      enum: ['created', 'notified', 'acknowledged', 'resolved', 'cancelled'],
      default: 'created',
      index: true
    },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    },
    address: { type: String, trim: true },
    note: { type: String, trim: true },
    emergencyContactsSnapshot: [
      {
        name: { type: String, trim: true },
        phone: { type: String, trim: true },
        relationship: { type: String, trim: true },
        notifiedAt: { type: Date }
      }
    ],
    liveLocationShare: {
      isEnabled: { type: Boolean, default: true },
      shareTokenHash: { type: String, select: false },
      expiresAt: { type: Date }
    },
    towingFallback: {
      isRequired: { type: Boolean, default: false },
      reason: { type: String, trim: true },
      assignedProviderId: { type: mongoose.Schema.Types.ObjectId, ref: 'MechanicProfile' }
    },
    escalation: {
      level: { type: Number, default: 0 },
      status: {
        type: String,
        enum: ['none', 'contacts_notified', 'admin_notified', 'external_help_required'],
        default: 'none'
      },
      escalatedAt: { type: Date }
    },
    notifiedAt: { type: Date },
    resolvedAt: { type: Date }
  },
  { timestamps: true }
);

sosEventSchema.index({ location: '2dsphere' });

export const SosEvent = mongoose.model('SosEvent', sosEventSchema);
