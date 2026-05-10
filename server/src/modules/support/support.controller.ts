import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import * as supportService from './support.service.js';

export const createDispute = asyncHandler(async (req: Request, res: Response) => {
  const dispute = await supportService.createDispute(req.user!.id, req.body);

  res.status(201).json({ data: dispute });
});

export const listMyDisputes = asyncHandler(async (req: Request, res: Response) => {
  const disputes = await supportService.listMyDisputes(req.user!.id);

  res.status(200).json({ data: disputes });
});

export const listAllDisputes = asyncHandler(async (_req: Request, res: Response) => {
  const disputes = await supportService.listAllDisputes();

  res.status(200).json({ data: disputes });
});
