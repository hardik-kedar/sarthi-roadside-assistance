import mongoose from 'mongoose';

import { ROLES } from '../../constants/roles.js';

const userSchema = new mongoose.Schema(
  {
    phone: { type: String, required: true, unique: true, index: true },
    name: { type: String, trim: true },
    vehicleType: {
      type: String,
      enum: ['bike', 'car', 'auto', 'truck', 'other'],
      default: 'other'
    },
    vehicleNumber: { type: String, trim: true, uppercase: true },
    emergencyContacts: [
      {
        name: { type: String, trim: true },
        phone: { type: String, trim: true },
        relationship: { type: String, trim: true }
      }
    ],
    defaultLocation: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: undefined },
      address: { type: String, trim: true }
    },
    role: {
      type: String,
      enum: Object.values(ROLES),
      required: true,
      index: true
    },
    isBlocked: { type: Boolean, default: false },
    lastLoginAt: { type: Date }
  },
  { timestamps: true }
);

userSchema.index({ defaultLocation: '2dsphere' }, { sparse: true });

export const User = mongoose.model('User', userSchema);
