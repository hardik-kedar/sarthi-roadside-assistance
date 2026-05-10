import { Router } from 'express';

import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validateRequest } from '../../middlewares/validate-request.js';
import { sendOtpNotification, sendRequestAlert, sendSmsNotification } from './notification.controller.js';
import {
  sendOtpNotificationSchema,
  sendRequestAlertSchema,
  sendSmsNotificationSchema
} from './notification.validation.js';

export const notificationRouter = Router();

notificationRouter.post('/otp', validateRequest(sendOtpNotificationSchema), sendOtpNotification);
notificationRouter.post('/sms', authenticate, authorize('admin'), validateRequest(sendSmsNotificationSchema), sendSmsNotification);
notificationRouter.post(
  '/request-alerts',
  authenticate,
  authorize('admin'),
  validateRequest(sendRequestAlertSchema),
  sendRequestAlert
);
