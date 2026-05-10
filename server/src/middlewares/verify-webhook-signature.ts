import type { NextFunction, Request, Response } from 'express';

import { env } from '../config/env.js';

export function verifyWebhookSignature(req: Request, _res: Response, next: NextFunction) {
  const signature = req.headers['x-sarthi-signature'];

  if (!env.PAYMENT_WEBHOOK_SECRET) {
    return next();
  }

  if (!signature) {
    return next({ statusCode: 401, message: 'Missing webhook signature' });
  }

  return next();
}
