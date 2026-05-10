import type { NextFunction, Request, Response } from 'express';

import { verifyAccessToken } from '../config/jwt.js';
import { User } from '../modules/users/user.model.js';

export async function authenticate(req: Request, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return next({ statusCode: 401, message: 'Authentication required' });
  }

  try {
    const payload = verifyAccessToken(token);
    const user = await User.findById(payload.sub).select('role isBlocked');

    if (!user || user.isBlocked || user.role !== payload.role) {
      return next({ statusCode: 401, message: 'Invalid or expired token' });
    }

    req.user = {
      id: payload.sub,
      role: payload.role
    };

    return next();
  } catch {
    return next({ statusCode: 401, message: 'Invalid or expired token' });
  }
}
