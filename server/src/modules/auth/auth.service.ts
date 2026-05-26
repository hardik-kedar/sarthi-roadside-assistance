import { randomBytes, randomUUID } from 'node:crypto';

import bcrypt from 'bcryptjs';

import { ROLES, type Role } from '../../constants/roles.js';
import { env } from '../../config/env.js';
import { signAccessToken } from '../../config/jwt.js';
import { ApiError } from '../../utils/api-error.js';

import { User } from '../users/user.model.js';
import { RefreshToken } from './refresh-token.model.js';

interface AuthRequestMeta {
  ipAddress?: string;
  userAgent?: string | string[];
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: Role;
}

interface LoginPayload {
  email: string;
  password: string;
  role: Role;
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

  name: string;

  email: string;

  password: string;

  role: Role;

  isBlocked?: boolean;
}

const SALT_ROUNDS = 10;

const REFRESH_TOKEN_HASH_ROUNDS = 12;

export async function register(
  payload: RegisterPayload
) {
  const email = normalizeEmail(
    payload.email
  );

  const existingUser =
    await User.findOne({
      email,
    });

  if (existingUser) {
    throw new ApiError(
      409,
      'Email already registered'
    );
  }

  if (payload.role === ROLES.ADMIN) {
    throw new ApiError(
      403,
      'Admin accounts cannot be self-created'
    );
  }

  const hashedPassword =
    await bcrypt.hash(
      payload.password,
      SALT_ROUNDS
    );

  const user = await User.create({
    name: payload.name,
    email,
    password: hashedPassword,
    role: payload.role,
    lastLoginAt: new Date(),
  });

  return serializeUser(
    toAuthIdentity(user)
  );
}

export async function login(
  payload: LoginPayload,
  meta: AuthRequestMeta = {}
) {
  const email = normalizeEmail(
    payload.email
  );

  const user = await User.findOne({
    email,
  });

  if (!user) {
    throw new ApiError(
      401,
      'Invalid email or password'
    );
  }

  if (user.role !== payload.role) {
    throw new ApiError(
      401,
      'Invalid role selected'
    );
  }

  if (user.isBlocked) {
    throw new ApiError(
      403,
      'Account is blocked'
    );
  }

  const isPasswordValid =
    await bcrypt.compare(
      payload.password,
      user.password
    );

  if (!isPasswordValid) {
    throw new ApiError(
      401,
      'Invalid email or password'
    );
  }

  user.lastLoginAt =
    new Date();

  await user.save();

  const identity =
    toAuthIdentity(user);

  const tokens =
    await issueSessionTokens(
      identity,
      meta
    );

  return {
    user: serializeUser(
      identity
    ),

    ...tokens,
  };
}

export async function refreshSession(
  refreshToken: string,
  meta: AuthRequestMeta = {}
) {
  const currentToken =
    await verifyRefreshToken(
      refreshToken
    );

  const user =
    await User.findById(
      currentToken.userId
    );

  if (
    !user ||
    user.isBlocked
  ) {
    throw new ApiError(
      401,
      'Session is no longer valid'
    );
  }

  currentToken.revokedAt =
    new Date();

  currentToken.revokedReason =
    'rotated';

  const identity =
    toAuthIdentity(user);

  const nextToken =
    await createRefreshToken(
      identity._id.toString(),
      identity.role,
      meta,
      currentToken.familyId
    );

  currentToken.replacedByTokenId =
    nextToken.id;

  await currentToken.save();

  return {
    user: serializeUser(
      identity
    ),

    accessToken:
      signAccessToken({
        sub:
          identity._id.toString(),

        role:
          identity.role,
      }),

    refreshToken:
      nextToken.token,

    tokenType:
      'Bearer',

    expiresIn:
      env.JWT_ACCESS_EXPIRES_IN,
  };
}

export async function logout(
  refreshToken?: string
) {
  if (!refreshToken) {
    return;
  }

  try {
    const token =
      await verifyRefreshToken(
        refreshToken
      );

    token.revokedAt =
      new Date();

    token.revokedReason =
      'logout';

    await token.save();
  } catch {
    // idempotent
  }
}

async function issueSessionTokens(
  user: AuthIdentity,
  meta: AuthRequestMeta
) {
  const refreshToken =
    await createRefreshToken(
      user._id.toString(),
      user.role,
      meta
    );

  return {
    accessToken:
      signAccessToken({
        sub:
          user._id.toString(),

        role:
          user.role,
      }),

    refreshToken:
      refreshToken.token,

    tokenType:
      'Bearer',

    expiresIn:
      env.JWT_ACCESS_EXPIRES_IN,
  };
}

async function createRefreshToken(
  userId: string,
  _role: Role,
  meta: AuthRequestMeta,
  familyId: string =
    randomUUID()
) {
  const secret =
    randomBytes(48).toString(
      'base64url'
    );

  const tokenHash =
    await bcrypt.hash(
      secret,
      REFRESH_TOKEN_HASH_ROUNDS
    );

  const expiresAt =
    getRefreshTokenExpiry();

  const tokenRecord =
    new RefreshToken({
      userId,
      tokenHash,
      familyId,
      expiresAt,

      userAgent:
        normalizeUserAgent(
          meta.userAgent
        ),

      ipAddress:
        meta.ipAddress,
    });

  await tokenRecord.save();

  return {
    id: tokenRecord._id,

    token:
      `${tokenRecord._id.toString()}.${secret}`,
  };
}

async function verifyRefreshToken(
  refreshToken: string
): Promise<TokenRecord> {
  const [tokenId, secret] =
    refreshToken.split('.');

  if (!tokenId || !secret) {
    throw new ApiError(
      401,
      'Invalid refresh token'
    );
  }

  const token =
    (await RefreshToken.findById(
      tokenId
    )) as TokenRecord | null;

  if (
    !token ||
    token.revokedAt ||
    token.expiresAt <=
      new Date()
  ) {
    throw new ApiError(
      401,
      'Invalid refresh token'
    );
  }

  const isValid =
    await bcrypt.compare(
      secret,
      token.tokenHash
    );

  if (!isValid) {
    token.revokedAt =
      new Date();

    token.revokedReason =
      'reuse_detected';

    await token.save();

    throw new ApiError(
      401,
      'Invalid refresh token'
    );
  }

  return token;
}

function serializeUser(
  user: AuthIdentity
) {
  return {
    id:
      user._id.toString(),

    name:
      user.name,

    email:
      user.email,

    role:
      user.role,
  };
}

function toAuthIdentity(
  user: unknown
): AuthIdentity {
  const data =
    user as AuthIdentity;

  return {
    _id:
      data._id,

    name:
      data.name,

    email:
      data.email,

    password:
      data.password,

    role:
      data.role as Role,

    isBlocked:
      data.isBlocked,
  };
}

function normalizeEmail(
  email: string
) {
  return email
    .trim()
    .toLowerCase();
}

function normalizeUserAgent(
  userAgent?:
    | string
    | string[]
) {
  return Array.isArray(
    userAgent
  )
    ? userAgent.join(', ')
    : userAgent;
}

function getRefreshTokenExpiry() {
  const match =
    env.JWT_REFRESH_EXPIRES_IN.match(
      /^(\d+)([dhm])$/
    );

  if (!match) {
    return new Date(
      Date.now() +
        30 *
          24 *
          60 *
          60 *
          1000
    );
  }

  const amount = Number(
    match[1]
  );

  const unit = match[2];

  const multipliers = {
    d:
      24 *
      60 *
      60 *
      1000,

    h:
      60 * 60 * 1000,

    m:
      60 * 1000,
  };

  return new Date(
    Date.now() +
      amount *
        multipliers[
          unit as keyof typeof multipliers
        ]
  );
}