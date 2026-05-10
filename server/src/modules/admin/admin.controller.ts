import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import * as adminService from './admin.service.js';

export const getPendingMechanics = asyncHandler(async (_req: Request, res: Response) => {
  const mechanics = await adminService.getPendingMechanics();

  res.status(200).json({ data: mechanics });
});

export const verifyMechanic = asyncHandler(async (req: Request, res: Response) => {
  const mechanic = await adminService.verifyMechanic(req.params.mechanicId, req.body);

  res.status(200).json({ data: mechanic });
});

export const getCommissionSummary = asyncHandler(async (_req: Request, res: Response) => {
  const summary = await adminService.getCommissionSummary();

  res.status(200).json({ data: summary });
});

export const getAdminAnalytics = asyncHandler(async (_req: Request, res: Response) => {
  const analytics = await adminService.getAdminAnalytics();

  res.status(200).json({ data: analytics });
});
