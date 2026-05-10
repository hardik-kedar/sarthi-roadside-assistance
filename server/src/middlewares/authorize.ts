import type { NextFunction, Request, Response } from 'express';

import type { JwtRole } from '../config/jwt.js';

export function authorize(...allowedRoles: JwtRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    return next();
  };
}
