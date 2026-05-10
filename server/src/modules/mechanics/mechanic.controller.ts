import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import * as mechanicService from './mechanic.service.js';

export const onboardMechanic = asyncHandler(async (req: Request, res: Response) => {
  const profile = await mechanicService.createMechanicProfile(req.user!.id, req.body);

  res.status(201).json({ data: profile });
});

export const getMechanicProfile = asyncHandler(async (req: Request, res: Response) => {
  const profile = await mechanicService.getMechanicProfile(req.user!.id);

  res.status(200).json({ data: profile });
});

export const updateAvailability = asyncHandler(async (req: Request, res: Response) => {
  const profile = await mechanicService.updateMechanicAvailability(req.user!.id, req.body);

  res.status(200).json({ data: profile });
});

export const updateLocation = asyncHandler(async (req: Request, res: Response) => {
  const profile = await mechanicService.updateMechanicLocation(req.user!.id, req.body);

  res.status(200).json({ data: profile });
});

export const findNearbyMechanics = asyncHandler(async (req: Request, res: Response) => {
  const mechanics = await mechanicService.findNearbyMechanics(req.query);

  res.status(200).json({ data: mechanics });
});
