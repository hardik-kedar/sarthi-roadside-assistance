import type { Request, Response } from 'express';

import { asyncHandler } from '../../utils/async-handler.js';
import * as sosService from './sos.service.js';

export const createSosEvent = asyncHandler(async (req: Request, res: Response) => {
  const event = await sosService.createSosEvent(req.user!.id, req.body);

  res.status(201).json({ data: event });
});

export const getSosEvent = asyncHandler(async (req: Request, res: Response) => {
  const event = await sosService.getSosEvent(req.params.sosId);

  res.status(200).json({ data: event });
});

export const createEmergencyContact = asyncHandler(async (req: Request, res: Response) => {
  const contact = await sosService.createEmergencyContact(req.user!.id, req.body);

  res.status(201).json({ data: contact });
});

export const listEmergencyContacts = asyncHandler(async (req: Request, res: Response) => {
  const contacts = await sosService.listEmergencyContacts(req.user!.id);

  res.status(200).json({ data: contacts });
});
