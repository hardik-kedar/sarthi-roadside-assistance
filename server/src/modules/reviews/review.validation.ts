import { z } from 'zod';

export const createReviewSchema = z.object({
  body: z.object({
    mechanicId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId'),
    score: z.number().min(1).max(5),
    comment: z.string().max(500).optional()
  }),
  params: z.object({
    requestId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId')
  }),
  query: z.object({}).optional()
});
