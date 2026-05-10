import { Router } from 'express';

import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validateRequest } from '../../middlewares/validate-request.js';
import {
  acceptRequest,
  completeRequest,
  createRequest,
  getRequest,
  rejectRequest,
  updateRequestStatus
} from './request.controller.js';
import { createRequestSchema, requestIdParamSchema, updateRequestStatusSchema } from './request.validation.js';

export const requestRouter = Router();

requestRouter.post('/', authenticate, authorize('user'), validateRequest(createRequestSchema), createRequest);
requestRouter.get('/:requestId', authenticate, authorize('user', 'mechanic', 'admin'), validateRequest(requestIdParamSchema), getRequest);
requestRouter.post('/:requestId/accept', authenticate, authorize('mechanic'), validateRequest(requestIdParamSchema), acceptRequest);
requestRouter.post('/:requestId/reject', authenticate, authorize('mechanic'), validateRequest(requestIdParamSchema), rejectRequest);
requestRouter.patch('/:requestId/status', authenticate, authorize('mechanic', 'admin'), validateRequest(updateRequestStatusSchema), updateRequestStatus);
requestRouter.post('/:requestId/complete', authenticate, authorize('mechanic'), validateRequest(requestIdParamSchema), completeRequest);
