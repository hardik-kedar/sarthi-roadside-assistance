import { Router } from 'express';

import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validateRequest } from '../../middlewares/validate-request.js';
import { createEmergencyContact, createSosEvent, getSosEvent, listEmergencyContacts } from './sos.controller.js';
import { createEmergencyContactSchema, createSosEventSchema, sosIdParamSchema } from './sos.validation.js';

export const sosRouter = Router();

sosRouter.post(
  '/emergency-contacts',
  authenticate,
  authorize('user'),
  validateRequest(createEmergencyContactSchema),
  createEmergencyContact
);
sosRouter.get('/emergency-contacts/me', authenticate, authorize('user'), listEmergencyContacts);
sosRouter.post('/', authenticate, authorize('user'), validateRequest(createSosEventSchema), createSosEvent);
sosRouter.get('/:sosId', authenticate, authorize('user', 'admin'), validateRequest(sosIdParamSchema), getSosEvent);
