import mongoose from 'mongoose';

const mechanicProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    phone: { type: String, required: true, index: true },
    fullName: { type: String, required: true, trim: true },
    aadhaarLast4: { type: String, trim: true },
    aadhaarMasked: { type: String, trim: true },
    aadhaarEncryptedRef: { type: String, select: false },
    aadhaarEncryptionVersion: { type: String, select: false },
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
      index: true
    },
    shopName: { type: String, trim: true },
    shopAddress: { type: String, trim: true },
    skills: [{ type: String, trim: true }],
    serviceRadius: { type: Number, default: 5 },
    availability: {
      day: { type: Boolean, default: true },
      night: { type: Boolean, default: false },
      isOnline: { type: Boolean, default: false }
    },
    earnings: {
      totalEarned: { type: Number, default: 0 },
      pendingPayout: { type: Number, default: 0 },
      completedJobs: { type: Number, default: 0 }
    },
    currentLocation: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }
    },
    reviewAverage: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

mechanicProfileSchema.index({ currentLocation: '2dsphere' });

export const MechanicProfile = mongoose.model('MechanicProfile', mechanicProfileSchema);
