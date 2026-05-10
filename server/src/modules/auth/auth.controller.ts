import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import * as authService from './auth.service.js';

export const requestOtp = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.requestOtp(req.body, {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent']
  });

  res.status(202).json({ data: result });
});

export const verifyOtp = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.verifyOtp(req.body, {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent']
  });

  res.status(200).json({
    data: result,
    meta: {
      authenticated: true
    }
  });
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  await authService.logout(req.body.refreshToken);

  res.status(204).send();
});

export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.refreshSession(req.body.refreshToken, {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent']
  });

  res.status(200).json({ data: result });
});
