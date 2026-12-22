# Production deployment checklist

No hosting provider is selected or configured. These are provider-neutral requirements that preserve the existing frontend/backend split.

## Frontend

```bash
npm --prefix frontend install
npm --prefix frontend run build
npm --prefix frontend start
```

Set `NEXT_PUBLIC_API_BASE_URL` to the HTTPS backend `/api` origin and `NEXT_PUBLIC_SITE_URL` to the HTTPS public frontend origin. Configure the public origin before launch so metadata and social URLs are correct.

## Backend

```bash
npm --prefix backend install
npm --prefix backend run check
npm --prefix backend test
npm --prefix backend start
```

Set `NODE_ENV=production`, a unique `APP_VERSION`, HTTPS-facing `FRONTEND_URL`, MongoDB URI, JWT secrets of at least 32 characters, and only the provider variables that have been separately verified. Keep `EMAIL_PROVIDER`, AI, routing, OAuth, and payments disabled until their verification gates are complete.

## Proxy and cookies

Terminate HTTPS at the selected proxy/platform, forward the original protocol correctly, set the exact frontend CORS origin, and keep cookies `Secure` with `SameSite=Lax`. Use a narrow cookie domain only when frontend and backend intentionally share that domain. Do not expose the backend directly without TLS.

## Release and rollback

1. Run dependency install from lockfiles, lint, backend checks, tests, and production build.
2. Back up MongoDB before schema or application changes.
3. Deploy frontend and backend artifacts with the same release identifier.
4. Check `/api/health/live` and `/api/health/ready`.
5. Run authenticated smoke tests against a safe test account.
6. Roll back frontend and backend together to the previous artifacts if health, authentication, ownership, or data integrity checks fail.

Do not enable payments until provider sandbox, signature verification, checkout, webhook idempotency, renewal, refund, and chargeback behavior are tested.
