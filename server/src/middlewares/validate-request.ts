import type { NextFunction, Request, Response } from 'express';
import type { ZodSchema } from 'zod';

export function validateRequest(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query
    });

    if (!result.success) {
      return next({
        statusCode: 422,
        message: 'Validation failed',
        details: result.error.flatten()
      });
    }

    const data = result.data as {
      body?: unknown;
      params?: unknown;
      query?: unknown;
    };

    req.body = data.body ?? req.body;
    req.params = (data.params ?? req.params) as typeof req.params;
    req.query = (data.query ?? req.query) as typeof req.query;

    return next();
  };
}
