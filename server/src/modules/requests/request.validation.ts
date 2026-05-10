import { z } from 'zod';

import { REQUEST_STATUSES } from './request.constants.js';

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId');

export const createRequestSchema = z.object({
  body: z.object({
    issueType: z.enum(['flat_tire', 'battery_dead', 'fuel_empty', 'engine_issue', 'towing', 'other']),
    issueDescription: z.string().max(500).optional(),
    sosEventId: objectId.optional(),
    userLocation: z.object({
      latitude: z.number().min(-90).max(90),
      longitude: z.number().min(-180).max(180)
    }),
    userAddress: z.string().max(300).optional(),
    destination: z
      .object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
        address: z.string().max(300).optional()
      })
      .optional(),
    preferredSkill: z.string().min(2).max(80).optional(),
    radiusKm: z.number().min(1).max(100).optional(),
    cancellationReason: z.string().max(300).optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const requestIdParamSchema = z.object({
  body: z.object({}).optional(),
  params: z.object({
    requestId: objectId
  }),
  query: z.object({}).optional()
});

export const updateRequestStatusSchema = z.object({
  body: z.object({
    status: z.enum([
      REQUEST_STATUSES.MECHANIC_EN_ROUTE,
      REQUEST_STATUSES.ARRIVED,
      REQUEST_STATUSES.IN_SERVICE,
      REQUEST_STATUSES.COMPLETED,
      REQUEST_STATUSES.CANCELLED
    ]),
    etaMinutes: z.number().min(1).max(1440).optional(),
    cancellationReason: z.string().max(300).optional()
  }),
  params: z.object({
    requestId: objectId
  }),
  query: z.object({}).optional()
});
