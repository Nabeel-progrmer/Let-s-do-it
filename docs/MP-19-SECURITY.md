# MP-19 payment security

- The backend is the only authority for plan, amount, currency and subscription state.
- Frontend success/cancel URLs cannot activate Premium.
- Checkout is authenticated and CSRF-protected; arbitrary plan prices are rejected.
- Payment processing remains disabled until a provider adapter is approved.
- No card number, CVV, payment credential or provider secret is stored by this application.
- Raw request bytes are captured for a future provider webhook verifier without logging them.
- `PaymentWebhookEvent` has a unique provider/event ID for idempotency and stores only a payload hash and processing status.
- Provider-specific signature verification belongs to the selected adapter; the generic HMAC helper is not used as a substitute for a provider's documented scheme.
- Owner complimentary Premium is separate from paid subscriptions and is never revoked by subscription cancellation, refund or expiry.
- Manual grants remain separate from payment transactions and require admin authorization, CSRF and audit records.
- Payment-disabled checkout and webhook calls create no transaction or subscription.
