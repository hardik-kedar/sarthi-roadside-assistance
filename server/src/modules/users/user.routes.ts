import { Router } from 'express';

import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validateRequest } from '../../middlewares/validate-request.js';
import { getCurrentUser, updateCurrentUser } from './user.controller.js';
import { updateUserSchema } from './user.validation.js';

export const userRouter = Router();

userRouter.get('/me', authenticate, authorize('user', 'mechanic', 'admin'), getCurrentUser);
userRouter.patch('/me', authenticate, authorize('user', 'mechanic', 'admin'), validateRequest(updateUserSchema), updateCurrentUser);
