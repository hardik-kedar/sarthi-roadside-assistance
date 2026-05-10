import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import { getUserProfile, updateUserProfile } from './user.service.js';

export const getCurrentUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await getUserProfile(req.user!.id);

  res.status(200).json({ data: user });
});

export const updateCurrentUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await updateUserProfile(req.user!.id, req.body);

  res.status(200).json({ data: user });
});
