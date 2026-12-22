# Google OAuth architecture

Google uses the standard authorization-code flow with `openid email profile`, a random state cookie, and S256 PKCE. The callback exchanges the code server-side and validates the returned ID token with `google-auth-library`, including issuer, audience, signature, expiry, and Google’s verified-email claim.

A verified Google subject is stored as a sparse unique `googleSubject` on the existing `User` document. A matching verified email may link Google to an existing account; an unverified existing account is never linked automatically. Successful Google authentication uses the same MP-02 refresh-session and HttpOnly-cookie mechanism.

The flow is disabled when credentials or base auth configuration are absent. No Google credentials were available during implementation, so the external authorization exchange remains unverified.
