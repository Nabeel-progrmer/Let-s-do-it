# Financial data security

- Budget and expense routes require the existing authenticated session.
- Every trip and expense query is scoped to the authenticated owner; user-supplied owner IDs are ignored.
- Mutations require the existing CSRF cookie/header pair.
- Request fields are allowlisted and normalized. Mongoose strict schemas and numeric bounds reject malformed or excessive values.
- Amounts are stored as integer minor units. Conversion never mutates original values and never treats an unavailable rate as zero.
- Exchange-rate requests use a fixed HTTPS provider endpoint, a five-second timeout, an allowlisted currency set, and a bounded six-hour in-process cache.
- No payment card, bank credential, money transfer, or continuous location data is stored.
- Expense summaries expose only records belonging to the authenticated trip owner.
- Existing Helmet, CORS, cookie hardening, rate limits, and error redaction remain active.
- No advertising, ad SDK, tracker, or payment processor was added.
