import { SosEvent } from './sos.model.js';
import { EmergencyContact } from './emergency-contact.model.js';
import { toGeoPoint } from '../../types/geojson.js';

export async function createSosEvent(userId: string, payload: unknown) {
  const { location, ...rest } = payload as {
    location: { latitude: number; longitude: number };
  };

  return SosEvent.create({
    userId,
    ...rest,
    location: toGeoPoint(location.latitude, location.longitude)
  });
}

export async function getSosEvent(sosId: string) {
  return SosEvent.findById(sosId).select('-__v');
}

export async function createEmergencyContact(userId: string, payload: unknown) {
  return EmergencyContact.create({
    userId,
    ...(payload as object)
  });
}

export async function listEmergencyContacts(userId: string) {
  return EmergencyContact.find({ userId, isActive: true }).sort({ priority: 1 }).select('-__v');
}
