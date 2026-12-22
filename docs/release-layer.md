# Release layer

## Health and observability

The backend exposes:

- `GET /api/health/live` — liveness only. Returns the safe service name, version, status, and timestamp.
- `GET /api/health/ready` — readiness. Returns HTTP 200 only when MongoDB is configured and connected; otherwise HTTP 503. It reports only dependency states (`connected`, `unavailable`, `not_configured`, `configured`, or `disabled`) and never returns credentials, connection strings, stack traces, or account data.
- `GET /api/health/` — existing lightweight service health response.

Request IDs are accepted only when they match a safe allowlist and are returned in the response header. Otherwise a random UUID is generated. Morgan logs requests, and production uses combined format. Error responses expose a safe category/message and request ID; server logs must be sent only to a protected operator destination.

Operational checks should poll `/api/health/live` for process liveness and `/api/health/ready` for database readiness. Alert on repeated non-2xx responses, database readiness failures, elevated 5xx responses, and provider-specific application errors. No paid monitoring service is configured.

## Account export

Authenticated users can call `POST /api/users/me/data-export` with the normal CSRF header/cookie pair. The response is a bounded JSON export generated synchronously for that authenticated user. It includes profile, preferences, trips, saved destinations, expenses, passport, visits, achievements, memories, conversations, groups, partner/marketplace records, AI usage/credits, and subscription/payment status where present.

Passwords, password hashes, OAuth subjects, refresh sessions, reset/verification tokens, provider customer/subscription identifiers, secrets, and authorization values are removed recursively. The export is limited to 2 MiB and the endpoint is limited to two requests per 24 hours per process. No predictable public download URL or temporary export file is created.

## Account deletion and retention

`DELETE /api/users/me/account` requires authentication, CSRF, and the exact confirmation text `DELETE MY ACCOUNT`. The account is first locked as `deletion_requested`, sessions and token records are revoked/deleted, then owned personal records are deleted. Trips, expenses, saved destinations, memories, passport data, visits, achievements, safety data, conversations, AI records, partner records, notifications, and payment/subscription records are included. Group membership is removed; owned groups transfer to an existing active member where possible, otherwise the empty group and its children are removed.

On success the response reports `status: deleted`. If a database operation fails, the endpoint returns `DELETION_PENDING`; the account remains locked and the operation can be retried safely. The service does not claim deletion after a partial failure.

Current retention exception: administrative audit records are not automatically erased because they are operational integrity records. No legal/payment retention schedule is automated in this repository; an operator must establish jurisdiction-specific retention rules before enabling paid production operations.

## Privacy and logging

Do not log request bodies, cookies, authorization values, exports, provider keys, database URIs, or personal record contents. Rotate any secret that has appeared in a diagnostic environment. Configure platform log retention outside the application according to the deployment jurisdiction and privacy policy.
