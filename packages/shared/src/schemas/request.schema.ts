import { z } from 'zod';

export const createAssistanceRequestSchema = z.object({
  issueType: z.enum(['flat_tire', 'battery_dead', 'fuel_empty', 'engine_issue', 'towing', 'other']),
  issueDescription: z.string().max(500).optional(),
  pickupLocation: z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180)
  }),
  vehicleId: z.string().optional()
});

