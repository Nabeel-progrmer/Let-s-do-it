# MP-17 deployment guide

## Local

```bash
npm install
npm --prefix frontend install
npm --prefix backend install
npm run dev
```

Set backend variables from `backend/.env.example` and frontend `NEXT_PUBLIC_API_BASE_URL` from `frontend/.env.example`. Keep JWT secrets outside source control. Use HTTPS in production so secure cookies and PWA installation work. Set `FRONTEND_URL` to the exact frontend origin and configure OAuth callback URLs to the deployed backend origin.

## Zero-cost constraints

The core app can run with payments, email, Google OAuth, AI, routing and optional live providers disabled. MongoDB Atlas/free hosting availability and provider terms change; confirm current limits before deployment. No provider is represented as guaranteed free or production-grade here.

## Operations

Back up MongoDB before releases. Restore into a separate database first and verify application connectivity. Keep logs free of secrets, rotate JWT/email/provider secrets, and use the request ID to correlate client and backend failures. Roll back by deploying the previous frontend and backend artifacts together. Account deletion/data export procedures must follow the application's privacy policy and applicable law.

The current repository is not launch-ready until the Next.js Windows build/runtime blocker is removed and browser/PWA verification completes.
