import { z } from 'zod';

export const createPaymentOrderSchema = z.object({
  body: z.object({
    requestId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId'),
    amount: z.number().positive()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
