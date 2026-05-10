import { beforeEach, describe, expect, it, vi } from 'vitest';

const requestModel = vi.hoisted(() => ({
  AssistanceRequest: {
    create: vi.fn(),
    findById: vi.fn(),
    findOne: vi.fn(),
    findOneAndUpdate: vi.fn(),
    findByIdAndUpdate: vi.fn()
  }
}));

const mechanicModel = vi.hoisted(() => ({
  MechanicProfile: {
    findOne: vi.fn()
  }
}));

const matching = vi.hoisted(() => ({
  findNearbyMechanics: vi.fn()
}));

const realtime = vi.hoisted(() => ({
  realtimePublisher: {
    emitToUser: vi.fn(),
    emitToMechanic: vi.fn(),
    emitToRequest: vi.fn()
  }
}));

vi.mock('../src/modules/requests/request.model.js', () => requestModel);
vi.mock('../src/modules/mechanics/mechanic.model.js', () => mechanicModel);
vi.mock('../src/modules/mechanics/mechanic.service.js', () => matching);
vi.mock('../src/realtime/realtime-events.js', () => realtime);

const {
  acceptAssistanceRequest,
  createAssistanceRequest,
  getAssistanceRequest,
  updateAssistanceRequestStatus
} = await import('../src/modules/requests/request.service.js');

describe('request lifecycle', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a request, broadcasts nearby mechanic alerts, and returns broadcasted state', async () => {
    requestModel.AssistanceRequest.findOne.mockReturnValue({
      select: vi.fn().mockResolvedValue(null)
    });
    requestModel.AssistanceRequest.create.mockResolvedValue({
      _id: { toString: () => '507f1f77bcf86cd799439021' },
      userId: '507f1f77bcf86cd799439011',
      issueType: 'flat_tire',
      userLocation: { type: 'Point', coordinates: [77.59, 12.97] }
    });
    matching.findNearbyMechanics.mockResolvedValue({
      map: [],
      list: [{ mechanicId: '507f1f77bcf86cd799439012' }]
    });
    requestModel.AssistanceRequest.findByIdAndUpdate.mockReturnValue({
      select: vi.fn().mockResolvedValue({ status: 'broadcasted' })
    });

    const request = await createAssistanceRequest('507f1f77bcf86cd799439011', {
      issueType: 'flat_tire',
      userLocation: { latitude: 12.97, longitude: 77.59 },
      radiusKm: 5,
      preferredSkill: 'flat_tire'
    });

    expect(request.status).toBe('broadcasted');
    expect(matching.findNearbyMechanics).toHaveBeenCalledWith(
      expect.objectContaining({
        latitude: 12.97,
        longitude: 77.59,
        skill: 'flat_tire'
      })
    );
    expect(realtime.realtimePublisher.emitToMechanic).toHaveBeenCalledWith(
      '507f1f77bcf86cd799439012',
      'request:alert',
      expect.objectContaining({ issueType: 'flat_tire' })
    );
  });

  it('prevents double acceptance with an atomic update', async () => {
    mechanicModel.MechanicProfile.findOne.mockReturnValue({
      select: vi.fn().mockResolvedValue({
        verificationStatus: 'verified',
        availability: { isOnline: true }
      })
    });
    requestModel.AssistanceRequest.findOneAndUpdate.mockReturnValue({
      select: vi.fn().mockResolvedValue(null)
    });

    await expect(
      acceptAssistanceRequest('507f1f77bcf86cd799439021', '507f1f77bcf86cd799439012')
    ).rejects.toMatchObject({
      statusCode: 409
    });

    expect(requestModel.AssistanceRequest.findOneAndUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        status: { $in: ['pending', 'broadcasted'] },
        mechanicId: { $exists: false }
      }),
      expect.any(Object),
      { new: true }
    );
  });

  it('rejects unverified mechanics when accepting requests', async () => {
    mechanicModel.MechanicProfile.findOne.mockReturnValue({
      select: vi.fn().mockResolvedValue({
        verificationStatus: 'pending',
        availability: { isOnline: true }
      })
    });

    await expect(
      acceptAssistanceRequest('507f1f77bcf86cd799439021', '507f1f77bcf86cd799439012')
    ).rejects.toMatchObject({
      statusCode: 403
    });
  });

  it('prevents users from viewing other users requests', async () => {
    requestModel.AssistanceRequest.findById.mockReturnValue({
      select: vi.fn().mockResolvedValue({
        userId: { toString: () => '507f1f77bcf86cd799439099' }
      })
    });

    await expect(
      getAssistanceRequest('507f1f77bcf86cd799439021', {
        id: '507f1f77bcf86cd799439011',
        role: 'user'
      })
    ).rejects.toMatchObject({
      statusCode: 403
    });
  });

  it('prevents mechanics from updating unassigned requests', async () => {
    requestModel.AssistanceRequest.findById.mockResolvedValue({
      status: 'accepted',
      mechanicId: { toString: () => '507f1f77bcf86cd799439099' }
    });

    await expect(
      updateAssistanceRequestStatus(
        '507f1f77bcf86cd799439021',
        { id: '507f1f77bcf86cd799439012', role: 'mechanic' },
        'mechanic_en_route'
      )
    ).rejects.toMatchObject({
      statusCode: 403
    });
  });
});
