import { z } from 'zod';

export const verifyMechanicSchema = z.object({
  body: z.object({
    status: z.enum(['verified', 'rejected'])
  }),
  params: z.object({
    mechanicId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId')
  }),
  query: z.object({}).optional()
});
