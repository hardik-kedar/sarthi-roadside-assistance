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

/* REGISTER */
authRouter.post(
  '/register',
  validateRequest(registerSchema),
  register
);

/* LOGIN */
authRouter.post(
  '/login',
  validateRequest(loginSchema),
  login
);

/* LOGOUT */
authRouter.post(
  '/logout',
  validateRequest(logoutSchema),
  logout
);

/* REFRESH TOKEN */
authRouter.post(
  '/refresh',
  validateRequest(refreshTokenSchema),
  refreshToken
);