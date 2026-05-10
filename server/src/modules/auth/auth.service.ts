import { randomBytes, randomUUID } from 'node:crypto';

import bcrypt from 'bcryptjs';

import { ROLES, type Role } from '../../constants/roles.js';
import { env } from '../../config/env.js';
import { signAccessToken } from '../../config/jwt.js';
import { ApiError } from '../../utils/api-error.js';
import { User } from '../users/user.model.js';
import { OtpSession } from './auth.model.js';
import { mockOtpProvider } from './otp.provider.js';
import { RefreshToken } from './refresh-token.model.js';

interface AuthRequestMeta {
  ipAddress?: string;
  userAgent?: string | string[];
}

interface RequestOtpPayload {
  phone: string;
  role: Role;
}

interface VerifyOtpPayload extends RequestOtpPayload {
  otp: string;
}

interface TokenRecord {
  _id: { toString(): string };
  userId: { toString(): string };
  tokenHash: string;
  familyId: string;
  expiresAt: Date;
  revokedAt?: Date;
  revokedReason?: string;
  replacedByTokenId?: unknown;
  save(): Promise<unknown>;
}

interface AuthIdentity {
  _id: { toString(): string };
  phone: string;
  role: Role;
  name?: string;
  vehicleType?: string;
  vehicleNumber?: string;
}

const OTP_HASH_ROUNDS = 10;
const REFRESH_TOKEN_HASH_ROUNDS = 12;

export async function requestOtp(payload: RequestOtpPayload, _meta: AuthRequestMeta = {}) {
  const phone = normalizePhone(payload.phone);
  const role = payload.role;

  await enforceOtpCooldown(phone, role);

  const challenge = await mockOtpProvider.generate(phone);
  const otpHash = await bcrypt.hash(challenge.otp, OTP_HASH_ROUNDS);

  await OtpSession.create({
    phone,
    role,
    otpHash,
    attempts: 0,
    expiresAt: challenge.expiresAt
  });

  await mockOtpProvider.deliver(challenge);

  return {
    delivery: 'mock',
    expiresAt: challenge.expiresAt,
    resendAfterSeconds: env.OTP_RESEND_COOLDOWN_SECONDS
  };
}

export async function verifyOtp(payload: VerifyOtpPayload, meta: AuthRequestMeta = {}) {
  const phone = normalizePhone(payload.phone);
  const role = payload.role;
  const session = await getActiveOtpSession(phone, role);

  if (!session) {
    throw new ApiError(401, 'OTP is invalid or expired');
  }

  if (session.attempts >= env.OTP_MAX_ATTEMPTS) {
    throw new ApiError(429, 'OTP attempt limit exceeded');
  }

  const isValid = await bcrypt.compare(payload.otp, session.otpHash);

  if (!isValid) {
    session.attempts += 1;
    await session.save();
    throw new ApiError(401, 'OTP is invalid or expired');
  }

  session.consumedAt = new Date();
  await session.save();

  const user = await findOrCreateIdentity(phone, role);
  const identity = toAuthIdentity(user);
  const tokens = await issueSessionTokens(identity, meta);

  return {
    user: serializeUser(identity),
    ...tokens
  };
}

export async function refreshSession(refreshToken: string, meta: AuthRequestMeta = {}) {
  const currentToken = await verifyRefreshToken(refreshToken);
  const user = await User.findById(currentToken.userId);

  if (!user || user.isBlocked) {
    throw new ApiError(401, 'Session is no longer valid');
  }

  currentToken.revokedAt = new Date();
  currentToken.revokedReason = 'rotated';

  const identity = toAuthIdentity(user);
  const nextToken = await createRefreshToken(identity._id.toString(), identity.role, meta, currentToken.familyId);
  currentToken.replacedByTokenId = nextToken.id;
  await currentToken.save();

  return {
    user: serializeUser(identity),
    accessToken: signAccessToken({ sub: identity._id.toString(), role: identity.role }),
    refreshToken: nextToken.token,
    tokenType: 'Bearer',
    expiresIn: env.JWT_ACCESS_EXPIRES_IN
  };
}

export async function logout(refreshToken?: string) {
  if (!refreshToken) {
    return;
  }

  try {
    const token = await verifyRefreshToken(refreshToken);
    token.revokedAt = new Date();
    token.revokedReason = 'logout';
    await token.save();
  } catch {
    // Logout is intentionally idempotent.
  }
}

async function enforceOtpCooldown(phone: string, role: Role) {
  const latestSession = await OtpSession.findOne({ phone, role, consumedAt: { $exists: false } }).sort({
    createdAt: -1
  });

  if (!latestSession?.createdAt) {
    return;
  }

  const cooldownEndsAt = new Date(latestSession.createdAt).getTime() + env.OTP_RESEND_COOLDOWN_SECONDS * 1000;

  if (Date.now() < cooldownEndsAt) {
    throw new ApiError(429, 'Please wait before requesting another OTP');
  }
}

async function getActiveOtpSession(phone: string, role: Role) {
  return OtpSession.findOne({
    phone,
    role,
    consumedAt: { $exists: false },
    expiresAt: { $gt: new Date() }
  }).sort({ createdAt: -1 });
}

async function findOrCreateIdentity(phone: string, role: Role) {
  const existingUser = await User.findOne({ phone });

  if (existingUser) {
    if (existingUser.role !== role) {
      throw new ApiError(409, 'Phone number is already registered with another role');
    }

    if (existingUser.isBlocked) {
      throw new ApiError(403, 'Account is blocked');
    }

    existingUser.lastLoginAt = new Date();
    await existingUser.save();
    return existingUser;
  }

  if (role === ROLES.ADMIN) {
    throw new ApiError(403, 'Admin accounts must be provisioned before login');
  }

  return User.create({
    phone,
    role,
    lastLoginAt: new Date()
  });
}

async function issueSessionTokens(user: AuthIdentity, meta: AuthRequestMeta) {
  const refreshToken = await createRefreshToken(user._id.toString(), user.role, meta);

  return {
    accessToken: signAccessToken({ sub: user._id.toString(), role: user.role }),
    refreshToken: refreshToken.token,
    tokenType: 'Bearer',
    expiresIn: env.JWT_ACCESS_EXPIRES_IN
  };
}

async function createRefreshToken(userId: string, _role: Role, meta: AuthRequestMeta, familyId: string = randomUUID()) {
  const secret = randomBytes(48).toString('base64url');
  const tokenHash = await bcrypt.hash(secret, REFRESH_TOKEN_HASH_ROUNDS);
  const expiresAt = getRefreshTokenExpiry();
  const tokenRecord = new RefreshToken({
    userId,
    tokenHash,
    familyId,
    expiresAt,
    userAgent: normalizeUserAgent(meta.userAgent),
    ipAddress: meta.ipAddress
  });

  await tokenRecord.save();

  return {
    id: tokenRecord._id,
    token: `${tokenRecord._id.toString()}.${secret}`
  };
}

async function verifyRefreshToken(refreshToken: string): Promise<TokenRecord> {
  const [tokenId, secret] = refreshToken.split('.');

  if (!tokenId || !secret) {
    throw new ApiError(401, 'Invalid refresh token');
  }

  const token = (await RefreshToken.findById(tokenId)) as TokenRecord | null;

  if (!token || token.revokedAt || token.expiresAt <= new Date()) {
    throw new ApiError(401, 'Invalid refresh token');
  }

  const isValid = await bcrypt.compare(secret, token.tokenHash);

  if (!isValid) {
    token.revokedAt = new Date();
    token.revokedReason = 'reuse_detected';
    await token.save();
    throw new ApiError(401, 'Invalid refresh token');
  }

  return token;
}

function serializeUser(user: AuthIdentity) {
  return {
    id: user._id.toString(),
    phone: user.phone,
    role: user.role,
    name: user.name ?? null,
    vehicleType: user.vehicleType ?? null,
    vehicleNumber: user.vehicleNumber ?? null
  };
}

function toAuthIdentity(user: unknown): AuthIdentity {
  const data = user as AuthIdentity;

  return {
    _id: data._id,
    phone: data.phone,
    role: data.role as Role,
    name: data.name,
    vehicleType: data.vehicleType,
    vehicleNumber: data.vehicleNumber
  };
}

function normalizePhone(phone: string) {
  return phone.trim().replace(/\s+/g, '');
}

function normalizeUserAgent(userAgent?: string | string[]) {
  return Array.isArray(userAgent) ? userAgent.join(', ') : userAgent;
}

function getRefreshTokenExpiry() {
  const match = env.JWT_REFRESH_EXPIRES_IN.match(/^(\d+)([dhm])$/);

  if (!match) {
    return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  }

  const amount = Number(match[1]);
  const unit = match[2];
  const multipliers = {
    d: 24 * 60 * 60 * 1000,
    h: 60 * 60 * 1000,
    m: 60 * 1000
  };

  return new Date(Date.now() + amount * multipliers[unit as keyof typeof multipliers]);
}
