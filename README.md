# Sarthi

Sarthi is a roadside assistance marketplace for vehicle users, mechanics, and admins.

Core flow:

1. Vehicle user reports a breakdown with live location and issue type.
2. Nearby verified mechanics receive the alert.
3. A mechanic accepts the request.
4. User and mechanic use live ETA, contact, and service status updates.
5. Service is completed with payment, reviews, and admin visibility.

## Workspace

```txt
sarthi/
  apps/
    web/        React + Vite + Tailwind app for vehicle users and mechanics
    admin/      React + Vite + Tailwind admin dashboard
  server/       Node.js, Express, TypeScript, MongoDB API
  packages/
    shared/     Shared constants, validation schemas, and types
  docs/         Product, API, and architecture notes
```

## Roles

- `user`: vehicle user needing roadside help.
- `mechanic`: verified service provider receiving and completing jobs.
- `admin`: back-office operator for verification, fraud prevention, support, analytics, and commissions.

## Getting Started

This scaffold is intentionally dependency-light. Install dependencies inside each app when implementation begins.

```bash
cd sarthi/server
npm install
npm run typecheck
npm run dev
```

Phase 4 auth notes live in [docs/auth-identity.md](docs/auth-identity.md).

```bash
cd sarthi/apps/web
npm install
npm run dev
```

```bash
cd sarthi/apps/admin
npm install
npm run dev
```
