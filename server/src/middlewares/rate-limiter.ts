import rateLimit from 'express-rate-limit';

import { rateLimitOptions } from '../config/security.js';

export const apiRateLimiter = rateLimit(rateLimitOptions);
