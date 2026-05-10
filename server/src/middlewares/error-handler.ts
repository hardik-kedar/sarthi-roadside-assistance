import type { NextFunction, Request, Response } from 'express';

interface HttpError extends Error {
  statusCode?: number;
  details?: unknown;
}

export function errorHandler(error: HttpError, _req: Request, res: Response, _next: NextFunction) {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    message: error.message || 'Internal server error',
    details: error.details
  });
}
