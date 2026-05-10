import { z } from 'zod';

export const sendOtpNotificationSchema = z.object({
  body: z.object({
    phone: z.string().min(10).max(15),
    otp: z.string().length(6)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const sendSmsNotificationSchema = z.object({
  body: z.object({
    phone: z.string().min(10).max(15),
    body: z.string().min(1).max(500)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const sendRequestAlertSchema = z.object({
  body: z.object({
    mechanicUserId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId'),
    requestId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId'),
    title: z.string().min(1).max(120),
    body: z.string().min(1).max(500)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
