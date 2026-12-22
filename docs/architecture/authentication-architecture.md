# Authentication architecture

Express is the only authentication authority. The browser uses credentialed requests to the REST API and never stores access or refresh tokens in localStorage.

Login creates a short-lived signed access token and a random refresh token. Both are stored in HttpOnly cookies; the refresh token is stored server-side only as a SHA-256 hash in `RefreshSession`. Refresh rotates the old record and token. Logout revokes the current refresh session, while logout-all revokes every session for the user.

State-changing authenticated requests require the readable `wayfarer_csrf` cookie value in the `x-csrf-token` header. Cookies are `Secure` in production and use `SameSite=Lax`. CORS is restricted to `FRONTEND_URL`.

Verification and password-reset tokens are generated with `crypto.randomBytes`, stored only as hashes, expire, and are single-use. Email delivery is an interface with disabled, console-development, and future provider implementations.

MongoDB is intentionally required for account operations. If it is not configured, the API returns an explicit `AUTH_NOT_CONFIGURED` response rather than using fake accounts.
