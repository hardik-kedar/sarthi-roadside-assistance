# Folder Structure

```txt
sarthi/
  apps/
    web/
      tailwind.config.js     Tailwind setup for vehicle user and mechanic UI
      src/
        app/                 React routing and app providers
        features/
          auth/              Phone OTP login
          user/              Vehicle user flows
          mechanic/          Mechanic dashboard and jobs
          requests/          Assistance request client API
          locations/         GPS and live tracking hooks
          chat/              User-mechanic messaging
          payments/          Payment client API
          reviews/           Review client API
        layouts/             App shells
        services/            API and realtime clients
        store/               Client state
        styles/              Global styles
    admin/
      tailwind.config.js     Tailwind setup for internal dashboard UI
      src/
        app/                 Admin routing
        layouts/             Admin dashboard shell
        pages/               Verification, fraud, commissions, support, analytics
        services/            Admin API client
        styles/              Admin styles
  server/
    tsconfig.json            TypeScript compiler settings
    src/
      config/                Environment and database setup
      jobs/                  Scheduled background work
      middlewares/           Auth, role guards, errors
      modules/
        admin/               Admin operations
        auth/                OTP and sessions
        mechanics/           Mechanic onboarding, availability, radius
        notifications/       OTP, SMS, and request alerts
        payments/            Orders, webhooks, commissions, payouts
        reviews/             Reviews
        requests/            Breakdown request lifecycle
        sos/                 Emergency SOS events
        support/             User and mechanic complaints, refunds, disputes
        users/               Shared user identity
      realtime/              Socket.IO setup
      routes/                API route mounting
      utils/                 API helpers
    tests/                   API tests
  packages/
    shared/
      src/
        constants/           Roles, issue types, statuses
        schemas/             Shared validation schemas
  infra/
    docker/                  Local infrastructure
    nginx/                   Reverse proxy configs
  scripts/                   Maintenance and automation scripts
```
