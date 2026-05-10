import { Router } from 'express';

import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validateRequest } from '../../middlewares/validate-request.js';
import { createReview } from './review.controller.js';
import { createReviewSchema } from './review.validation.js';

export const reviewRouter = Router();

reviewRouter.post('/requests/:requestId', authenticate, authorize('user'), validateRequest(createReviewSchema), createReview);
