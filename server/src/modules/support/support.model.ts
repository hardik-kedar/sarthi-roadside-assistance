import mongoose from 'mongoose';

const disputeSchema = new mongoose.Schema(
  {
    raisedByUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'AssistanceRequest', index: true },
    category: {
      type: String,
      enum: ['payment', 'refund', 'service_quality', 'fraud', 'safety', 'other'],
      required: true,
      index: true
    },
    subject: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['open', 'in_review', 'resolved', 'rejected'],
      default: 'open',
      index: true
    },
    refund: {
      isRequested: { type: Boolean, default: false },
      amount: { type: Number },
      reason: { type: String, trim: true },
      status: {
        type: String,
        enum: ['not_applicable', 'requested', 'approved', 'rejected', 'processed'],
        default: 'not_applicable'
      }
    },
    resolutionNote: { type: String, trim: true },
    resolvedAt: { type: Date }
  },
  { timestamps: true }
);

export const Dispute = mongoose.model('Dispute', disputeSchema);
