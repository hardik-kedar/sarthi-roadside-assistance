import { Router } from 'express';

import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validateRequest } from '../../middlewares/validate-request.js';
import { createDispute, listAllDisputes, listMyDisputes } from './support.controller.js';
import { createDisputeSchema } from './support.validation.js';

export const supportRouter = Router();

supportRouter.post('/disputes', authenticate, authorize('user', 'mechanic'), validateRequest(createDisputeSchema), createDispute);
supportRouter.get('/disputes/me', authenticate, authorize('user', 'mechanic'), listMyDisputes);
supportRouter.get('/disputes', authenticate, authorize('admin'), listAllDisputes);
