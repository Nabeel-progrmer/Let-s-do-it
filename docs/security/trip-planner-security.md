# Trip planner security

- Every trip route uses the existing `requireAuth` middleware.
- Every read and mutation scopes the query to `owner: req.auth.user._id`; an ID from another account returns `TRIP_NOT_FOUND` rather than revealing ownership.
- POST, PUT, duplicate, and DELETE operations require the existing CSRF cookie/header pair.
- Controllers whitelist and normalize trip fields instead of spreading arbitrary request fields into a model.
- Mongoose schema limits strings, dates, counts, coordinates, activity counts, and destination counts.
- No location history, continuous tracking, advertising, payment, or third-party AI service is introduced.
- Database failures return a real unavailable response and never pretend that data was saved.
- Existing Helmet, CORS, cookie hardening, rate limiting, and centralized error handling remain active.

Trip content is user data. The application returns only the authenticated user's trips and exposes only the selected public destination records needed to render a plan.
