# Budget and expense architecture

MP-06 keeps the trip budget on `Trip` and stores each recorded expense in an owner-scoped `Expense` collection.

## Data model

`Trip.budget` contains a three-letter currency, integer `totalMinor`, and category allocation records with integer `amountMinor`. `Expense` contains the owning user, trip reference, title, integer `amountMinor`, original currency, date, category, payer, participant names, exact split records, notes, and timestamps.

Indexes on `Expense` cover `{ owner, trip, expenseDate }` and `{ owner, trip, category }`. All queries include both owner and trip. Original amount/currency are never overwritten by conversion.

## API

- `GET /api/trips/:tripId/expenses/budget`
- `PUT /api/trips/:tripId/expenses/budget`
- `GET /api/trips/:tripId/expenses`
- `POST /api/trips/:tripId/expenses`
- `PUT /api/trips/:tripId/expenses/:expenseId`
- `DELETE /api/trips/:tripId/expenses/:expenseId`
- `GET /api/trips/:tripId/expenses/summary`
- `GET /api/trips/:tripId/expenses/currency-rates?from=EUR&to=USD`
- `POST /api/trips/:tripId/expenses/split-preview`

All private routes use the existing authentication, CSRF, rate limiting, centralized errors, and ownership checks.

## Calculations

Money is converted to integer minor units before storage. Equal splits allocate the remainder to the first participants so the sum exactly equals the expense. Custom splits must reconcile exactly. A summary converts only expenses with a verified rate; if any currency lacks a rate, authoritative total/remaining/utilization are reported as unavailable rather than zero.

Frankfurter's public API is used as the no-credential provider, with a six-hour process cache. Responses include source, timestamp, and stale status. Provider failure without a cached rate is explicit and does not prevent recording an expense.
