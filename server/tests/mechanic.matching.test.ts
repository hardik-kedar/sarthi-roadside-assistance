import { beforeEach, describe, expect, it, vi } from 'vitest';

const mechanicModel = vi.hoisted(() => ({
  MechanicProfile: {
    aggregate: vi.fn()
  }
}));

vi.mock('../src/modules/mechanics/mechanic.model.js', () => mechanicModel);

const { findNearbyMechanics } = await import('../src/modules/mechanics/mechanic.service.js');

describe('mechanic matching', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('queries verified online mechanics by GeoJSON radius and skill', async () => {
    mechanicModel.MechanicProfile.aggregate.mockResolvedValue([
      {
        _id: 'profile-1',
        userId: 'mechanic-1',
        fullName: 'Asha Mechanic',
        shopName: 'Asha Auto',
        shopAddress: 'MG Road',
        currentLocation: { type: 'Point', coordinates: [77.59, 12.97] },
        distanceKm: 1.234,
        serviceRadius: 5,
        skills: ['flat_tire'],
        availability: { isOnline: true },
        reviewAverage: 4.5,
        reviewCount: 12
      }
    ]);

    const result = await findNearbyMechanics({
      latitude: 12.97,
      longitude: 77.59,
      radiusKm: 10,
      skill: 'flat_tire'
    });

    const pipeline = mechanicModel.MechanicProfile.aggregate.mock.calls[0][0];
    expect(pipeline[0].$geoNear).toEqual(
      expect.objectContaining({
        maxDistance: 10000,
        spherical: true,
        query: expect.objectContaining({
          verificationStatus: 'verified',
          'availability.isOnline': true,
          skills: 'flat_tire'
        })
      })
    );
    expect(pipeline).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          $match: expect.objectContaining({
            $expr: { $lte: ['$distanceKm', '$serviceRadius'] }
          })
        })
      ])
    );
    expect(result.map[0]).toEqual(
      expect.objectContaining({
        mechanicId: 'mechanic-1',
        distanceKm: 1.23
      })
    );
    expect(result.list[0]).toEqual(
      expect.objectContaining({
        mechanicId: 'mechanic-1',
        etaMinutes: expect.any(Number)
      })
    );
  });
});
