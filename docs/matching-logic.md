# Matching Logic

Mechanic discovery uses MongoDB GeoJSON and a `2dsphere` index on `currentLocation`.

## Endpoint

`GET /api/v1/mechanics/nearby`

Query:

- `latitude`
- `longitude`
- `radiusKm`
- `skill` optional

## Filters

Mechanics must satisfy:

- `verificationStatus = verified`
- `availability.isOnline = true`
- within query radius
- within their own `serviceRadius`
- optional skill match

## Sorting

Results sort by:

1. nearest distance
2. `reviewAverage` placeholder

## Response Shape

The service returns both:

- `map`: compact map marker data
- `list`: richer list-card data with ETA placeholder

