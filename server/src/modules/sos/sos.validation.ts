import { z } from 'zod';

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId');

export const createSosEventSchema = z.object({
  body: z.object({
    requestId: objectId.optional(),
    location: z.object({
      latitude: z.number().min(-90).max(90),
      longitude: z.number().min(-180).max(180)
    }),
    address: z.string().max(300).optional(),
    note: z.string().max(500).optional(),
    towingFallback: z
      .object({
        isRequired: z.boolean().default(false),
        reason: z.string().max(300).optional()
      })
      .optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const createEmergencyContactSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    phone: z.string().min(10).max(15),
    relationship: z.string().max(80).optional(),
    priority: z.number().min(1).max(10).optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const sosIdParamSchema = z.object({
  body: z.object({}).optional(),
  params: z.object({
    sosId: objectId
  }),
  query: z.object({}).optional()
});
