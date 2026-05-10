import { env } from './env.js';

export const corsOptions = {
  origin: [env.CLIENT_WEB_URL, env.CLIENT_ADMIN_URL],
  credentials: true
};

export const rateLimitOptions = {
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.RATE_LIMIT_MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false
};
