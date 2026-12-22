# Architecture overview

The application is a modular monolith with two independently runnable applications. Next.js owns presentation, routing, and browser-side API access. Express owns REST endpoints, security middleware, configuration, and future domain orchestration. MongoDB and AI providers remain optional integrations and are not connected in MP-01.

The browser will use `NEXT_PUBLIC_API_BASE_URL` for API requests; secrets are confined to the backend environment. API responses use `{ success, data }` for successful requests and `{ success: false, error: { code, message } }` for failures.

Future modules should be added by domain boundary (for example `features/trips` in the frontend and `controllers/trips`, `services/trips`, and `models/trips` in the backend), without splitting into microservices.
