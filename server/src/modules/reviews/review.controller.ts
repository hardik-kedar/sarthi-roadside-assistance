import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import * as reviewService from './review.service.js';

export const createReview = asyncHandler(async (req: Request, res: Response) => {
  const review = await reviewService.createReview(req.user!.id, req.params.requestId, req.body);

  res.status(201).json({ data: review });
});
