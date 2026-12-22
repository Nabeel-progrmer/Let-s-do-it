# Google OAuth setup (temporarily disabled)

Google Login is temporarily disabled. The existing OAuth controller remains isolated for a later re-enable, but the UI has no Google sign-in controls and both OAuth endpoints return `GOOGLE_LOGIN_DISABLED` without contacting Google.

The variables remain optional while disabled:

```text
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=
```

Never commit a client secret. Re-enable the isolated flow only after an explicit product decision and a separate OAuth security review.
