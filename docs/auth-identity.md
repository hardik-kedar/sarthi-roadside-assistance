# Auth And Identity

Phase 4 implements the passwordless identity backbone only.

## Flow

1. Client requests OTP with `phone` and `role`.
2. Server stores a hashed OTP session with expiry, attempt limits, and resend cooldown.
3. Client verifies OTP.
4. Server creates or logs in the identity for `user` or `mechanic`.
5. Server returns a JWT access token and opaque refresh token.
6. Refresh tokens rotate on every refresh and can be revoked on logout.

Admin accounts are not self-registered through OTP. An admin user must already exist before admin OTP login succeeds.

## Security

- OTPs are hashed before storage.
- OTP sessions expire automatically through MongoDB TTL.
- Refresh tokens are stored as hashes.
- Access tokens are JWTs used by role-aware middleware.
- Blocked users and role mismatches are rejected during authentication.

