import express from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const userModel = vi.hoisted(() => ({
  User: {
    findById: vi.fn()
  }
}));

vi.mock('../src/modules/users/user.model.js', () => userModel);

const { signAccessToken } = await import('../src/config/jwt.js');
const { authenticate } = await import('../src/middlewares/authenticate.js');
const { authorize } = await import('../src/middlewares/authorize.js');
const { errorHandler } = await import('../src/middlewares/error-handler.js');

function createProtectedApp(roles: Array<'user' | 'mechanic' | 'admin'>) {
  const app = express();

  app.get('/protected', authenticate, authorize(...roles), (_req, res) => {
    res.status(200).json({ ok: true });
  });
  app.use(errorHandler);

  return app;
}

describe('auth middleware', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('authenticates valid JWT access tokens', async () => {
    userModel.User.findById.mockReturnValue({
      select: vi.fn().mockResolvedValue({ role: 'user', isBlocked: false })
    });

    const token = signAccessToken({ sub: '507f1f77bcf86cd799439011', role: 'user' });
    const response = await request(createProtectedApp(['user']))
      .get('/protected')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
  });

  it('rejects missing tokens', async () => {
    const response = await request(createProtectedApp(['user'])).get('/protected');

    expect(response.status).toBe(401);
  });

  it('enforces role guards', async () => {
    userModel.User.findById.mockReturnValue({
      select: vi.fn().mockResolvedValue({ role: 'user', isBlocked: false })
    });

    const token = signAccessToken({ sub: '507f1f77bcf86cd799439011', role: 'user' });
    const response = await request(createProtectedApp(['admin']))
      .get('/protected')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
  });

  it('rejects blocked users', async () => {
    userModel.User.findById.mockReturnValue({
      select: vi.fn().mockResolvedValue({ role: 'user', isBlocked: true })
    });

    const token = signAccessToken({ sub: '507f1f77bcf86cd799439011', role: 'user' });
    const response = await request(createProtectedApp(['user']))
      .get('/protected')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(401);
  });
});
