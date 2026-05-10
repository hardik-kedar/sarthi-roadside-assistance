import { MechanicProfile } from './mechanic.model.js';
import { User } from '../users/user.model.js';
import { toGeoPoint } from '../../types/geojson.js';
import { ApiError } from '../../utils/api-error.js';
import { maskAadhaar, prepareEncryptedAadhaarPlaceholder } from '../../utils/aadhaar-security.js';

export async function createMechanicProfile(userId: string, payload: unknown) {
  const data = payload as { aadhaarLast4?: string };
  const user = await User.findById(userId).select('phone');

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return MechanicProfile.findOneAndUpdate(
    { userId },
    {
      userId,
      phone: user.phone,
      ...(payload as object),
      ...(data.aadhaarLast4
        ? {
            ...prepareEncryptedAadhaarPlaceholder(data.aadhaarLast4),
            aadhaarMasked: maskAadhaar(data.aadhaarLast4)
          }
        : {})
    },
    { new: true, upsert: true, runValidators: true }
  ).select('-__v');
}

export async function getMechanicProfile(userId: string) {
  const profile = await MechanicProfile.findOne({ userId }).select('-__v');

  if (!profile) {
    throw new ApiError(404, 'Mechanic profile not found');
  }

  return profile;
}

export async function updateMechanicAvailability(userId: string, payload: unknown) {
  return MechanicProfile.findOneAndUpdate(
    { userId },
    { availability: payload },
    { new: true }
  ).select('-__v');
}

export async function updateMechanicLocation(userId: string, payload: unknown) {
  const { latitude, longitude } = payload as { latitude: number; longitude: number };

  return MechanicProfile.findOneAndUpdate(
    { userId },
    { currentLocation: toGeoPoint(latitude, longitude) },
    { new: true }
  ).select('-__v');
}

export async function findNearbyMechanics(query: unknown) {
  const { latitude, longitude, radiusKm = 5, skill } = query as {
    latitude: number;
    longitude: number;
    radiusKm?: number;
    skill?: string;
  };

  const baseQuery: Record<string, unknown> = {
    verificationStatus: 'verified',
    'availability.isOnline': true
  };

  if (skill) {
    baseQuery.skills = skill;
  }

  const mechanics = await MechanicProfile.aggregate([
    {
      $geoNear: {
        near: {
          type: 'Point',
          coordinates: [longitude, latitude]
        },
        distanceField: 'distanceMeters',
        maxDistance: radiusKm * 1000,
        spherical: true,
        query: baseQuery
      }
    },
    {
      $addFields: {
        distanceKm: { $divide: ['$distanceMeters', 1000] }
      }
    },
    {
      $match: {
        $expr: {
          $lte: ['$distanceKm', '$serviceRadius']
        }
      }
    },
    {
      $sort: {
        distanceMeters: 1,
        reviewAverage: -1
      }
    },
    {
      $project: {
        __v: 0,
        aadhaarLast4: 0,
        aadhaarMasked: 0,
        aadhaarEncryptedRef: 0,
        aadhaarEncryptionVersion: 0
      }
    }
  ]);

  return {
    map: mechanics.map((mechanic) => ({
      mechanicId: mechanic.userId,
      profileId: mechanic._id,
      fullName: mechanic.fullName,
      shopName: mechanic.shopName,
      location: mechanic.currentLocation,
      distanceKm: Number(mechanic.distanceKm.toFixed(2)),
      serviceRadius: mechanic.serviceRadius,
      skills: mechanic.skills,
      availability: mechanic.availability,
      reviewAverage: mechanic.reviewAverage,
      reviewCount: mechanic.reviewCount
    })),
    list: mechanics.map((mechanic) => ({
      mechanicId: mechanic.userId,
      profileId: mechanic._id,
      fullName: mechanic.fullName,
      shopName: mechanic.shopName,
      shopAddress: mechanic.shopAddress,
      distanceKm: Number(mechanic.distanceKm.toFixed(2)),
      etaMinutes: estimateEtaMinutes(mechanic.distanceKm),
      serviceRadius: mechanic.serviceRadius,
      skills: mechanic.skills,
      reviewAverage: mechanic.reviewAverage,
      reviewCount: mechanic.reviewCount
    }))
  };
}

function estimateEtaMinutes(distanceKm: number) {
  return Math.max(5, Math.ceil((distanceKm / 25) * 60));
}
