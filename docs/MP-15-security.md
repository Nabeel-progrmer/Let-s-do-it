# MP-15 security

- Entitlements are checked and stored server-side.
- Payment-disabled checkout never creates a confirmed transaction or subscription.
- Payment transaction idempotency keys and webhook provider/event unique indexes prevent duplicate processing foundations.
- Webhook payloads are not accepted through a public route until provider signature verification is implemented.
- Admin access requires authentication plus the server-side `accountRole` value.
- Partner review actions create audit records.
- Marketplace inquiries are authenticated, CSRF-protected and tied to the requesting user.
- Published-listing filtering prevents unapproved partner data from being publicly displayed.
- No card data, secrets or provider credentials are stored by this foundation.
- Revenue aggregation counts only `confirmed` transactions and preserves currency buckets.
