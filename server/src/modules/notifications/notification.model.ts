import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    channel: {
      type: String,
      enum: ['otp', 'sms', 'push', 'in_app'],
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ['otp_login', 'request_alert', 'request_update', 'payment_update', 'support_update'],
      required: true,
      index: true
    },
    recipient: { type: String, required: true, trim: true },
    title: { type: String, trim: true },
    body: { type: String, trim: true },
    payload: { type: mongoose.Schema.Types.Mixed },
    status: {
      type: String,
      enum: ['queued', 'sent', 'failed'],
      default: 'queued',
      index: true
    },
    providerMessageId: { type: String, trim: true },
    sentAt: { type: Date },
    failedAt: { type: Date }
  },
  { timestamps: true }
);

export const Notification = mongoose.model('Notification', notificationSchema);
