# API Map

## Auth

- `POST /api/v1/auth/otp/request`
- `POST /api/v1/auth/otp/verify`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/refresh`

Auth responses return a session-safe `user`, `accessToken`, opaque `refreshToken`, `tokenType`, and access-token expiry.

## Users

- `GET /api/v1/users/me`
- `PATCH /api/v1/users/me`

## Mechanics

- `POST /api/v1/mechanics/onboarding`
- `GET /api/v1/mechanics/me`
- `PATCH /api/v1/mechanics/availability`
- `PATCH /api/v1/mechanics/location`
- `GET /api/v1/mechanics/nearby?latitude=&longitude=&radiusKm=&skill=`

## Assistance Requests

- `POST /api/v1/requests`
- `GET /api/v1/requests/:requestId`
- `POST /api/v1/requests/:requestId/accept`
- `POST /api/v1/requests/:requestId/reject`
- `PATCH /api/v1/requests/:requestId/status`
- `POST /api/v1/requests/:requestId/complete`

Request statuses:

- `pending`
- `broadcasted`
- `accepted`
- `mechanic_en_route`
- `arrived`
- `in_service`
- `completed`
- `cancelled`

## SOS

- `POST /api/v1/sos/emergency-contacts`
- `GET /api/v1/sos/emergency-contacts/me`
- `POST /api/v1/sos`
- `GET /api/v1/sos/:sosId`

## Notifications

- `POST /api/v1/notifications/otp`
- `POST /api/v1/notifications/sms`
- `POST /api/v1/notifications/request-alerts`

## Payments

- `POST /api/v1/payments/orders`
- `POST /api/v1/payments/webhook`

## Reviews

- `POST /api/v1/reviews/requests/:requestId`

## Support

- `POST /api/v1/support/disputes`
- `GET /api/v1/support/disputes/me`
- `GET /api/v1/support/disputes`

## Admin

- `GET /api/v1/admin/mechanics/pending`
- `PATCH /api/v1/admin/mechanics/:mechanicId/verify`
- `GET /api/v1/admin/commissions`
- `GET /api/v1/admin/analytics`
