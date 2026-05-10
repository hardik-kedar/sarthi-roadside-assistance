import mongoose from 'mongoose';

const otpSessionSchema = new mongoose.Schema(
  {
    phone: { type: String, required: true, index: true },
    otpHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['user', 'mechanic', 'admin'],
      required: true,
      index: true
    },
    attempts: { type: Number, default: 0 },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
    consumedAt: { type: Date }
  },
  { timestamps: true }
);

export const OtpSession = mongoose.model('OtpSession', otpSessionSchema);
