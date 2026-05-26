import { Router } from 'express';

import { validateRequest } from '../../middlewares/validate-request.js';

import {
  login,
  logout,
  refreshToken,
  register,
} from './auth.controller.js';

import {
  loginSchema,
  logoutSchema,
  refreshTokenSchema,
  registerSchema,
} from './auth.validation.js';

export const authRouter = Router();

authRouter.post(
  '/register',
  validateRequest(registerSchema),
  register
);

authRouter.post(
  '/login',
  validateRequest(loginSchema),
  login
);

authRouter.post(
  '/logout',
  validateRequest(logoutSchema),
  logout
);

authRouter.post(
  '/refresh',
  validateRequest(refreshTokenSchema),
  refreshToken
);