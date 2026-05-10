import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import * as paymentService from './payment.service.js';

export const createPaymentOrder = asyncHandler(async (req: Request, res: Response) => {
  const order = await paymentService.createPaymentOrder(req.user!.id, req.body);

  res.status(201).json({ data: order });
});

export const handlePaymentWebhook = asyncHandler(async (req: Request, res: Response) => {
  await paymentService.handlePaymentWebhook(req.body);

  res.status(202).json({ received: true });
});
