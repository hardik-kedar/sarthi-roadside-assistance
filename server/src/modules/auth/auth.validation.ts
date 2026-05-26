import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(2, 'Name is required'),

    email: z
      .string()
      .email('Valid email required'),

    password: z
      .string()
      .min(6, 'Password must be at least 6 characters'),

    role: z.enum([
      'user',
      'mechanic',
      'admin',
    ]),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z
      .string()
      .email('Valid email required'),

    password: z
      .string()
      .min(6, 'Password required'),

    role: z.enum([
      'user',
      'mechanic',
      'admin',
    ]),
  }),
});

export const logoutSchema = z.object({
  body: z.object({
    refreshToken: z.string(),
  }),
});

export const refreshTokenSchema = z.object({
  body: z.object({
    refreshToken: z.string(),
  }),
});