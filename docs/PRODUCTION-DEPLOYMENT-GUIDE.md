# Production Deployment Guide

This guide is provider-neutral. No hosting provider, domain or payment gateway is selected by this repository.

## Prerequisites

- Node.js and npm versions compatible with the lockfiles.
- A managed MongoDB database and a dedicated application database.
- HTTPS frontend and backend origins.
- A protected secret store for JWT secrets and provider credentials.
- MongoDB Database Tools for backup and restore operations.

## Environment configuration

Copy the variable names from `backend/.env.example` and `frontend/.env.example`; use protected values, never repository files or logs.

Backend production must set `NODE_ENV=production`, an HTTPS `FRONTEND_URL`, `MONGODB_URI`, unique JWT secrets of at least 32 characters and a release `APP_VERSION`. Keep email, OAuth, AI, routing and payments disabled until each integration has separate credentials and tests. The current backend fails closed when production HTTPS or MongoDB configuration is missing.

Frontend must set `NEXT_PUBLIC_API_BASE_URL` to the backend `/api` origin and `NEXT_PUBLIC_SITE_URL` to the public HTTPS frontend origin. The latter controls canonical and sitemap URLs.

## Database setup

Create the application database with least-privilege credentials and allow network access only from the selected backend. Start the backend once and verify `/api/health/ready` returns database `connected`. Run the temporary-account integration probes before release; they clean up their own test records.

## Build and start

```bash
npm ci
npm --prefix frontend ci
npm --prefix backend ci
npm run check
npm --prefix backend test
npm run build
npm --prefix frontend start
npm --prefix backend start
```

Frontend and backend should be deployed as separate services with the same release identifier. The frontend production start command serves the generated `.next-build` output. Do not start a second backend on a port already in use.

## HTTPS, cookies and proxy

Terminate TLS at the platform or reverse proxy, forward the original protocol, set the exact frontend origin in backend CORS configuration and preserve `Secure`/`SameSite=Lax` cookies. Use a narrow cookie domain only when both services intentionally share a parent domain. Never expose the backend directly over plain HTTP.

## Health verification and smoke tests

Check:

```text
GET /api/health/live    -> 200
GET /api/health/ready   -> 200 with database=connected
GET /                  -> 200
GET /robots.txt        -> 200
GET /sitemap.xml       -> 200
```

With a dedicated test account, verify register/login/logout, a trip create/read/update/delete cycle, an expense and summary, ownership denial for another account, AI-disabled or configured-provider behavior, logout/offline cleanup and the public Pakistan routes. Never use a real user's data for smoke tests.

## Backup and restore

Use the procedure in [backup-restore.md](backup-restore.md). Before a release, run `mongodump` to an encrypted archive outside the live host. Restore only to a separate test database with `mongorestore`; verify collections, indexes, authentication, ownership and trip/expense retrieval. Never use `--drop` against production.

## Rollback

1. Stop or drain the new release according to the platform's safe procedure.
2. Restore the previous frontend and backend artifacts together.
3. Keep the database unchanged unless a separately reviewed migration rollback exists.
4. Check live/readiness health and run the smoke tests with the dedicated test account.
5. Preserve logs and the release identifier for incident review.

## Post-deployment monitoring

Monitor health failures, authentication errors, database connection failures, 5xx rates, AI provider failures and unusual rate-limit activity. The repository does not include centralized metrics, alerting or log shipping; configure those at the selected platform before treating operations as complete.

## Payment and external provider gate

Payments must remain disabled until merchant approval, credentials, signed webhook verification, idempotency, renewal, refund and sandbox evidence are complete. AI may remain disabled safely, but the UI and API must continue to identify that state honestly.
