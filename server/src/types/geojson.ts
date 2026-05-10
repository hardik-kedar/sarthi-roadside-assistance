export interface GeoPoint {
  type: 'Point';
  coordinates: [longitude: number, latitude: number];
}

export function toGeoPoint(latitude: number, longitude: number): GeoPoint {
  return {
    type: 'Point',
    coordinates: [longitude, latitude]
  };
}
