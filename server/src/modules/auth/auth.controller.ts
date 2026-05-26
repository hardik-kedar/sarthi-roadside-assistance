import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';

import * as authService from './auth.service.js';

export const register = asyncHandler(
  async (req: Request, res: Response) => {
    const result =
      await authService.register(
        req.body
      );

    res.status(201).json({
      success: true,
      message:
        'Account created successfully',
      data: result,
    });
  }
);

export const login = asyncHandler(
  async (req: Request, res: Response) => {
    const result =
      await authService.login(
        req.body,
        {
          ipAddress: req.ip,
          userAgent:
            req.headers['user-agent'],
        }
      );

    res.status(200).json({
      success: true,
      message:
        'Login successful',
      data: result,
    });
  }
);

export const logout = asyncHandler(
  async (req: Request, res: Response) => {
    await authService.logout(
      req.body.refreshToken
    );

    res.status(204).send();
  }
);

export const refreshToken =
  asyncHandler(
    async (
      req: Request,
      res: Response
    ) => {
      const result =
        await authService.refreshSession(
          req.body.refreshToken,
          {
            ipAddress: req.ip,
            userAgent:
              req.headers[
                'user-agent'
              ],
          }
        );

      res.status(200).json({
        success: true,
        data: result,
      });
    }
  );