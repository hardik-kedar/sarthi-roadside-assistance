import mongoose from 'mongoose';

import { ROLES } from '../../constants/roles.js';

const userSchema = new mongoose.Schema(
  {
    /* BASIC INFO */
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    password: {
      type: String,
      required: true,
    },

    /* VEHICLE */
    vehicleType: {
      type: String,

      enum: [
        'bike',
        'car',
        'auto',
        'truck',
        'other',
      ],

      default: 'other',
    },

    vehicleNumber: {
      type: String,
      trim: true,
      uppercase: true,
    },

    /* EMERGENCY CONTACTS */
    emergencyContacts: [
      {
        name: {
          type: String,
          trim: true,
        },

        phone: {
          type: String,
          trim: true,
        },

        relationship: {
          type: String,
          trim: true,
        },
      },
    ],

    /* LOCATION */
defaultLocation: {
  type: {
    type: String,
    enum: ['Point'],
    default: 'Point',
  },

  coordinates: {
    type: [Number],

    default: [0, 0],
  },

  address: {
    type: String,
    trim: true,
    default: '',
  },
},

    /* ROLE */
    role: {
      type: String,

      enum: Object.values(
        ROLES
      ),

      required: true,

      index: true,
    },

    /* ACCOUNT */
    isBlocked: {
      type: Boolean,
      default: false,
    },

    lastLoginAt: {
      type: Date,
    },
  },

  {
    timestamps: true,
  }
);

/* GEO INDEX */
userSchema.index(
  {
    defaultLocation:
      '2dsphere',
  },

  {
    sparse: true,
  }
);

export const User =
  mongoose.model(
    'User',
    userSchema
  );