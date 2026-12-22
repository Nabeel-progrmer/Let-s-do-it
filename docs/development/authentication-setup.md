# Authentication setup

1. Copy `backend/.env.example` to `backend/.env`.
2. Set a reachable MongoDB URI.
3. Generate two independent random secrets of at least 32 characters for `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET`.
4. Set `FRONTEND_URL` to the exact browser origin.
5. Configure an email provider before enabling delivery. `EMAIL_PROVIDER=disabled` is the safe default.

For development-only token inspection, set `ALLOW_DEV_EMAIL_PREVIEW=true` while `NODE_ENV=development`. The API then returns a one-time token in the development response; never enable this in production.

Run `npm run dev` from the repository root. Without MongoDB and JWT secrets, public browsing and the frontend remain available, while account endpoints clearly return a configuration error.
