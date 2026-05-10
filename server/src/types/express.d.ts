import type { JwtRole } from '../config/jwt.js';

declare global {
  namespace Express {
    interface User {
      id: string;
      role: JwtRole;
    }

    interface Request {
      user?: User;
    }
  }
}

export {};
