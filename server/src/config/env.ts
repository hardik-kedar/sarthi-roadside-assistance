import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(5000),
  MONGO_URI: z.string().min(1).default('mongodb://127.0.0.1:27017/sarthi'),
  JWT_ACCESS_SECRET: z.string().min(1).default('dev-access-secret'),
  JWT_REFRESH_SECRET: z.string().min(1).default('dev-refresh-secret'),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('30d'),
  OTP_EXPIRES_IN_MINUTES: z.coerce.number().default(5),
  OTP_RESEND_COOLDOWN_SECONDS: z.coerce.number().default(60),
  OTP_MAX_ATTEMPTS: z.coerce.number().default(5),
  CLIENT_WEB_URL: z.string().url().default('http://localhost:5173'),
  CLIENT_ADMIN_URL: z.string().url().default('http://localhost:5174'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(15 * 60 * 1000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().default(300),
  OTP_PROVIDER: z.enum(['mock', 'sms']).default('mock'),
  NOTIFICATION_PROVIDER: z.enum(['mock', 'sms']).default('mock'),
  SMS_API_KEY: z.string().optional(),
  PAYMENT_PROVIDER: z.enum(['mock', 'razorpay', 'stripe']).default('mock'),
  PAYMENT_WEBHOOK_SECRET: z.string().optional()
});

const parsedEnv = envSchema.parse(process.env);

if (
  parsedEnv.NODE_ENV === 'production' &&
  (parsedEnv.JWT_ACCESS_SECRET === 'dev-access-secret' ||
    parsedEnv.JWT_REFRESH_SECRET === 'dev-refresh-secret')
) {
  throw new Error('Production JWT secrets must be configured');
}

export const env = parsedEnv;
