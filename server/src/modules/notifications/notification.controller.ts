import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import * as notificationService from './notification.service.js';

export const sendOtpNotification = asyncHandler(async (req: Request, res: Response) => {
  const notification = await notificationService.queueOtp(req.body);

  res.status(202).json({ data: notification });
});

export const sendSmsNotification = asyncHandler(async (req: Request, res: Response) => {
  const notification = await notificationService.queueSms(req.body);

  res.status(202).json({ data: notification });
});

export const sendRequestAlert = asyncHandler(async (req: Request, res: Response) => {
  const notification = await notificationService.queueRequestAlert(req.body);

  res.status(202).json({ data: notification });
});
