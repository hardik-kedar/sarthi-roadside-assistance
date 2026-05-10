import { z } from 'zod';

const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[1-9]\d{9,14}$/, 'Phone number must be E.164-like with 10-15 digits');

export const updateUserSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80).optional(),
    vehicleType: z.enum(['bike', 'car', 'auto', 'truck', 'other']).optional(),
    vehicleNumber: z.string().min(4).max(20).optional(),
    emergencyContacts: z
      .array(
        z.object({
          name: z.string().min(2).max(80),
          phone: phoneSchema,
          relationship: z.string().max(80).optional()
        })
      )
      .max(5)
      .optional(),
    defaultLocation: z
      .object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
        address: z.string().max(300).optional()
      })
      .optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
