# Architecture

## Applications

- `apps/web`: customer-facing React + Vite + Tailwind app for vehicle users and mechanics. It separates role experiences with route groups and role guards.
- `apps/admin`: internal React dashboard for admin verification, support, fraud review, analytics, and commission tracking.
- `server`: Node.js + Express + TypeScript API with modular domains for auth, users, mechanics, requests, notifications, SOS, payments, reviews, support, and admin.
- `packages/shared`: cross-app constants, issue types, role names, request statuses, and validation schemas.

## Backend Domains

- `auth`: phone OTP, JWT sessions, refresh tokens, role guards.
- `users`: vehicle user profile and account state.
- `mechanics`: onboarding, Aadhaar metadata, shop details, skills, service radius, availability, verification.
- `requests`: breakdown lifecycle, matching, mechanic accept/reject, ETA, completion.
- `notifications`: OTP, SMS, and emergency/request alerts.
- `sos`: emergency event capture, emergency contacts, live location share placeholders, towing fallback, escalation workflows, and GeoJSON location indexing.
- `payments`: service charge, platform commission, payouts.
- `reviews`: post-service feedback.
- `support`: disputes, complaints, and refund placeholders raised by users and mechanics.
- `admin`: verification queue, fraud signals, support tools.

## Realtime

Use Socket.IO or a managed realtime layer for:

- mechanic alert broadcasts,
- request status updates,
- live mechanic location,
- ETA changes,
- chat messages.

## MongoDB Notes

Store location fields as GeoJSON points with `2dsphere` indexes for nearby mechanic search.
