import { z } from 'zod';

export const createDisputeSchema = z.object({
  body: z.object({
    requestId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId').optional(),
    category: z.enum(['payment', 'refund', 'service_quality', 'fraud', 'safety', 'other']),
    subject: z.string().min(3).max(120),
    description: z.string().min(10).max(1000),
    refund: z
      .object({
        isRequested: z.boolean().default(false),
        amount: z.number().positive().optional(),
        reason: z.string().max(300).optional()
      })
      .optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
