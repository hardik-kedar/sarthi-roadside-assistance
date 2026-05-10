# Request Lifecycle

The emergency assistance request lifecycle is intentionally strict:

```txt
pending -> broadcasted -> accepted -> mechanic_en_route -> arrived -> in_service -> completed
                         \                                             /
                          ---------------- cancelled -----------------
```

## Creation

`POST /api/v1/requests` creates a request for the authenticated `user`.

The request stores:

- `userId`
- `mechanicId` after acceptance
- `issueType`
- `issueDescription`
- `userLocation` as GeoJSON
- optional `destination`
- `etaMinutes` placeholder
- `pricingEstimate` placeholder
- `paymentStatus` placeholder
- safety and matching metadata

## Broadcast

After creation, the backend searches nearby mechanics and stores notified mechanic ids. If none are found, the request remains in `pending` with `matching.noMechanicFound = true` and the fallback hook runs.

## Acceptance

Only verified online mechanics can accept. Acceptance is atomic with `findOneAndUpdate` so only one mechanic can win the race.

## Authorization

- Users can view their own requests.
- Mechanics can view and update only assigned requests.
- Admin can view and update requests.

## Realtime

Realtime rooms:

- `user:{id}`
- `mechanic:{id}`
- `request:{id}`

Events are scaffolded for request alerts, acceptance, status updates, and ETA changes.

