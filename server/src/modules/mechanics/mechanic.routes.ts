import { Router } from 'express';

import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validateRequest } from '../../middlewares/validate-request.js';
import {
  findNearbyMechanics,
  getMechanicProfile,
  onboardMechanic,
  updateAvailability,
  updateLocation
} from './mechanic.controller.js';
import {
  findNearbyMechanicsSchema,
  mechanicOnboardingSchema,
  updateAvailabilitySchema,
  updateLocationSchema
} from './mechanic.validation.js';

export const mechanicRouter = Router();

mechanicRouter.post('/onboarding', authenticate, authorize('mechanic'), validateRequest(mechanicOnboardingSchema), onboardMechanic);
mechanicRouter.get('/me', authenticate, authorize('mechanic'), getMechanicProfile);
mechanicRouter.patch('/availability', authenticate, authorize('mechanic'), validateRequest(updateAvailabilitySchema), updateAvailability);
mechanicRouter.patch('/location', authenticate, authorize('mechanic'), validateRequest(updateLocationSchema), updateLocation);
mechanicRouter.get('/nearby', authenticate, authorize('user', 'admin'), validateRequest(findNearbyMechanicsSchema), findNearbyMechanics);
