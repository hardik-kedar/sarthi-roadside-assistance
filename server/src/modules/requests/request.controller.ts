import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import * as requestService from './request.service.js';

export const createRequest = asyncHandler(async (req: Request, res: Response) => {
  const request = await requestService.createAssistanceRequest(req.user!.id, req.body);

  res.status(201).json({ data: request });
});

export const getRequest = asyncHandler(async (req: Request, res: Response) => {
  const request = await requestService.getAssistanceRequest(req.params.requestId, req.user!);

  res.status(200).json({ data: request });
});

export const acceptRequest = asyncHandler(async (req: Request, res: Response) => {
  const request = await requestService.acceptAssistanceRequest(req.params.requestId, req.user!.id);

  res.status(200).json({ data: request });
});

export const rejectRequest = asyncHandler(async (req: Request, res: Response) => {
  const request = await requestService.rejectAssistanceRequest(req.params.requestId, req.user!.id);

  res.status(200).json({ data: request });
});

export const updateRequestStatus = asyncHandler(async (req: Request, res: Response) => {
  const request = await requestService.updateAssistanceRequestStatus(req.params.requestId, req.user!, req.body.status, {
    etaMinutes: req.body.etaMinutes,
    cancellationReason: req.body.cancellationReason
  });

  res.status(200).json({ data: request });
});

export const completeRequest = asyncHandler(async (req: Request, res: Response) => {
  const request = await requestService.completeAssistanceRequest(req.params.requestId, req.user!.id);

  res.status(200).json({ data: request });
});
