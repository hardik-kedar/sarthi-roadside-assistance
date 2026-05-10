import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const authService = vi.hoisted(() => ({
  requestOtp: vi.fn(),
  verifyOtp: vi.fn(),
  refreshSession: vi.fn(),
  logout: vi.fn()
}));

vi.mock('../src/modules/auth/auth.service.js', () => authService);

const { createApp } = await import('../src/app.js');

describe('auth routes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('requests an OTP with a valid phone', async () => {
    authService.requestOtp.mockResolvedValue({
      delivery: 'mock',
      resendAfterSeconds: 60
    });

    const response = await request(createApp())
      .post('/api/v1/auth/otp/request')
      .send({ phone: '+919999999999', role: 'user' });

    expect(response.status).toBe(202);
    expect(authService.requestOtp).toHaveBeenCalledWith(
      { phone: '+919999999999', role: 'user' },
      expect.objectContaining({ ipAddress: expect.any(String) })
    );
  });

  it('rejects malformed OTP verification payloads', async () => {
    const response = await request(createApp())
      .post('/api/v1/auth/otp/verify')
      .send({ phone: '123', otp: '12' });

    expect(response.status).toBe(422);
    expect(authService.verifyOtp).not.toHaveBeenCalled();
  });

  it('verifies OTP and returns a session-safe response', async () => {
    authService.verifyOtp.mockResolvedValue({
      user: { id: 'user-id', phone: '+919999999999', role: 'user' },
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      tokenType: 'Bearer',
      expiresIn: '15m'
    });

    const response = await request(createApp())
      .post('/api/v1/auth/otp/verify')
      .send({ phone: '+919999999999', otp: '123456', role: 'user' });

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual(
      expect.objectContaining({
        accessToken: 'access-token',
        refreshToken: 'refresh-token',
        tokenType: 'Bearer'
      })
    );
    expect(response.body.meta).toEqual({ authenticated: true });
  });

  it('rotates refresh tokens', async () => {
    authService.refreshSession.mockResolvedValue({
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
      tokenType: 'Bearer',
      expiresIn: '15m'
    });

    const response = await request(createApp())
      .post('/api/v1/auth/refresh')
      .send({ refreshToken: 'token-id.refresh-secret-value-that-is-long-enough' });

    expect(response.status).toBe(200);
    expect(authService.refreshSession).toHaveBeenCalled();
    expect(response.body.data.refreshToken).toBe('new-refresh-token');
  });

  it('logs out idempotently', async () => {
    const response = await request(createApp())
      .post('/api/v1/auth/logout')
      .send({ refreshToken: 'token-id.refresh-secret-value-that-is-long-enough' });

    expect(response.status).toBe(204);
    expect(authService.logout).toHaveBeenCalledWith('token-id.refresh-secret-value-that-is-long-enough');
  });
});
