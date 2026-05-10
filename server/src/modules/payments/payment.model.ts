import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'AssistanceRequest', required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    mechanicId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    amount: { type: Number, required: true },
    commissionAmount: { type: Number, default: 0 },
    mechanicPayoutAmount: { type: Number, default: 0 },
    provider: { type: String, enum: ['mock', 'razorpay', 'stripe'], default: 'mock' },
    providerPaymentId: { type: String },
    status: { type: String, enum: ['created', 'paid', 'failed', 'refunded'], default: 'created', index: true }
  },
  { timestamps: true }
);

export const Payment = mongoose.model('Payment', paymentSchema);
