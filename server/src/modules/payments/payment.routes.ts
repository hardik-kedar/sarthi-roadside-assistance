import { Router } from 'express';

import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validateRequest } from '../../middlewares/validate-request.js';
import { verifyWebhookSignature } from '../../middlewares/verify-webhook-signature.js';
import { createPaymentOrder, handlePaymentWebhook } from './payment.controller.js';
import { createPaymentOrderSchema } from './payment.validation.js';

export const paymentRouter = Router();

paymentRouter.post('/orders', authenticate, authorize('user'), validateRequest(createPaymentOrderSchema), createPaymentOrder);
paymentRouter.post('/webhook', verifyWebhookSignature, handlePaymentWebhook);
