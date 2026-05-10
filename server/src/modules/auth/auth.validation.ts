import { z } from 'zod';

import { ROLES } from '../../constants/roles.js';

const roleSchema = z.enum([ROLES.USER, ROLES.MECHANIC, ROLES.ADMIN]);
const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[1-9]\d{9,14}$/, 'Phone number must be E.164-like with 10-15 digits');
const otpSchema = z.string().regex(/^\d{6}$/, 'OTP must be exactly 6 digits');

export const requestOtpSchema = z.object({
  body: z.object({
    phone: phoneSchema,
    role: roleSchema.default(ROLES.USER)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const verifyOtpSchema = z.object({
  body: z.object({
    phone: phoneSchema,
    otp: otpSchema,
    role: roleSchema.default(ROLES.USER)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const refreshTokenSchema = z.object({
  body: z.object({
    refreshToken: z.string().min(32)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const logoutSchema = z.object({
  body: z.object({
    refreshToken: z.string().min(32).optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
