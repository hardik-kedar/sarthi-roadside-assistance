import { Router } from 'express';

import { validateRequest } from '../../middlewares/validate-request.js';
import { logout, refreshToken, requestOtp, verifyOtp } from './auth.controller.js';
import { logoutSchema, refreshTokenSchema, requestOtpSchema, verifyOtpSchema } from './auth.validation.js';

export const authRouter = Router();

authRouter.post('/otp/request', validateRequest(requestOtpSchema), requestOtp);
authRouter.post('/otp/verify', validateRequest(verifyOtpSchema), verifyOtp);
authRouter.post('/logout', validateRequest(logoutSchema), logout);
authRouter.post('/refresh', validateRequest(refreshTokenSchema), refreshToken);
