# Authentication security

- Passwords use bcrypt with cost 12 and are never returned or logged.
- Access tokens expire after 15 minutes; refresh sessions expire after 30 days and rotate.
- Refresh token records contain hashes only. Expired records use MongoDB TTL indexes.
- Password reset and verification tokens are hashed, expire, and cannot be reused.
- Login, registration, and recovery endpoints are rate limited.
- Protected mutations use a double-submit CSRF token.
- CORS, Helmet, request-size limits, generic credential/recovery messages, and safe error responses are enabled.
- Profile updates use an explicit allowlist; password hashes are excluded by default from queries.
- Sessions expose only coarse user-agent text and timestamps; no precise location or device fingerprint is stored.

This is an implementation foundation, not a certification or a substitute for deployment-specific security review.
