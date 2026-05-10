import { Router } from 'express';

import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validateRequest } from '../../middlewares/validate-request.js';
import {
  getAdminAnalytics,
  getCommissionSummary,
  getPendingMechanics,
  verifyMechanic
} from './admin.controller.js';
import { verifyMechanicSchema } from './admin.validation.js';

export const adminRouter = Router();

adminRouter.use(authenticate, authorize('admin'));

adminRouter.get('/mechanics/pending', getPendingMechanics);
adminRouter.patch('/mechanics/:mechanicId/verify', validateRequest(verifyMechanicSchema), verifyMechanic);
adminRouter.get('/commissions', getCommissionSummary);
adminRouter.get('/analytics', getAdminAnalytics);
