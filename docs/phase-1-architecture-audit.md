# Phase 1 Architecture Audit

## Current Route Tree

Public:

- `/`
- `/login`
- `/verify-otp`
- `/join-mechanic`

User:

- `/user/dashboard`
- `/user/profile`
- `/user/request-help`
- `/user/request-status`
- `/user/nearby-mechanics`
- `/user/sos`

Mechanic:

- `/mechanic/dashboard`
- `/mechanic/jobs`
- `/mechanic/earnings`
- `/mechanic/profile`

Admin:

- `/admin/dashboard`
- `/admin/requests`
- `/admin/mechanics`
- `/admin/support`

Compatibility:

- `/user-dashboard` redirects to `/user/dashboard`

## Canonical Frontend Systems

- Route constants: `apps/web/src/constants/routes.js`
- Protected route: `apps/web/src/components/ProtectedRoute.jsx`
- Public route: `apps/web/src/components/auth/PublicRoute.jsx`
- Auth store: `apps/web/src/store/auth-store.js`
- API client: `apps/web/src/services/api-client.js`
- Socket client: `apps/web/src/services/socket-client.js`
- Map provider: `apps/web/src/services/map-provider.js`

## Auth And Session Flow

- Roles are standardized as `user`, `mechanic`, and `admin`.
- Login stores pending OTP context in Zustand and local storage.
- OTP verification creates a local session scaffold with access and refresh token slots.
- Role redirects are centralized in `apps/web/src/utils/role-redirect.js`.
- API requests read the access token from `apps/web/src/utils/storage.js`.

## Consolidation Completed

- Removed duplicate routed OTP page under `pages/public`.
- Removed stale feature-level placeholder auth, user, and mechanic pages.
- Removed duplicate `vite.config.js`; `vite.config.ts` is canonical.
- Converted `apps/web/src/app/ProtectedRoute.jsx` into a compatibility re-export.
- Updated frontend auth endpoint constants to match backend `/auth/otp/request` and `/auth/otp/verify`.

## Known Compatibility Shims

- `apps/web/src/app/router.jsx` re-exports the canonical app.
- `apps/web/src/app/ProtectedRoute.jsx` re-exports the canonical protected route.
- `apps/web/src/components/auth/ProtectedRoute.jsx` re-exports the canonical protected route.

These are intentionally retained to avoid breaking older imports while the app is still being consolidated.

## Backend Baseline

- Express app is mounted under `/api/v1`.
- Auth, users, mechanics, requests, notifications, payments, reviews, SOS, support, and admin modules exist.
- Backend typecheck passes.
- Backend tests pass: 5 files, 16 tests.

## Validation

- Web production build passes.
- Backend TypeScript typecheck passes.
- Backend test suite passes.

