import { z } from 'zod';

const aadhaarLast4Schema = z.string().regex(/^\d{4}$/, 'Aadhaar metadata must contain the last 4 digits only');

export const mechanicOnboardingSchema = z.object({
  body: z.object({
    fullName: z.string().min(2).max(120),
    aadhaarLast4: aadhaarLast4Schema,
    shopName: z.string().min(2).max(120),
    shopAddress: z.string().min(5).max(300),
    skills: z.array(z.string().min(2)).min(1),
    serviceRadius: z.number().min(1).max(100),
    availability: z
      .object({
        day: z.boolean().default(true),
        night: z.boolean().default(false),
        isOnline: z.boolean().default(false)
      })
      .optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const updateAvailabilitySchema = z.object({
  body: z.object({
    day: z.boolean().optional(),
    night: z.boolean().optional(),
    isOnline: z.boolean().optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const updateLocationSchema = z.object({
  body: z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const findNearbyMechanicsSchema = z.object({
  body: z.object({}).optional(),
  params: z.object({}).optional(),
  query: z.object({
    latitude: z.coerce.number().min(-90).max(90),
    longitude: z.coerce.number().min(-180).max(180),
    radiusKm: z.coerce.number().min(1).max(100).optional(),
    skill: z.string().min(2).max(80).optional()
  })
});
