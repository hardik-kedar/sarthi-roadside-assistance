import { User } from './user.model.js';
import { toGeoPoint } from '../../types/geojson.js';
import { ApiError } from '../../utils/api-error.js';

export async function getUserProfile(userId: string) {
  const user = await User.findById(userId).select('-__v');

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user;
}

export async function updateUserProfile(userId: string, payload: unknown) {
  const data = payload as {
    defaultLocation?: { latitude: number; longitude: number; address?: string };
  };

  const update = {
    ...(payload as object),
    ...(data.defaultLocation
      ? {
          defaultLocation: {
            ...toGeoPoint(data.defaultLocation.latitude, data.defaultLocation.longitude),
            address: data.defaultLocation.address
          }
        }
      : {})
  };

  const user = await User.findByIdAndUpdate(userId, update, { new: true, runValidators: true }).select('-__v');

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user;
}
