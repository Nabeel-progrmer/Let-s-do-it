# MP-19 implementation report

## Status

MP-19 provider-neutral payment architecture is implemented, but live payments remain disabled. No gateway was selected for production because Pakistan merchant eligibility, commercial terms and recurring-billing approval require direct provider confirmation.

## Implemented

- Central payment state/configuration with `PAYMENTS_ENABLED`, `PAYMENT_PROVIDER` and `PAYMENT_CURRENCY`.
- Provider-neutral checkout and webhook contracts with normalized unavailable states.
- Server-side plan/currency validation and authenticated CSRF-protected checkout route.
- Raw-body capture for future signed webhook adapters without logging payloads.
- Expanded transaction/subscription lifecycle fields for pending, active, past_due, cancelled, expired, refunded and payment_failed states.
- Unique webhook event protection fields and failure metadata.
- Existing MP-18 entitlement, credit, complimentary-owner, payment-disabled and admin-audit behavior preserved.
- Honest pricing and checkout behavior: no provider means no payment attempt, transaction, subscription or Premium activation.

## Provider decision

Safepay and Premier PayFast are technical candidates based on official documentation describing sandbox and recurring capabilities. Neither is integrated or approved. Stripe does not list Pakistan as a supported merchant country. See `docs/MP-19-PAYMENT-PROVIDER-RESEARCH.md`.

## Verification

- Backend tests: 34 passed; backend checks passed; frontend lint passed with no warnings.
- Live sandbox checkout: not verified; no gateway credentials or merchant account were available/approved.
- Live payment, webhook, renewal, refund and chargeback: not claimed.
- Browser/build verification remains subject to the known Windows `spawn EPERM` restriction.
