# MP-18 implementation report

## Delivered

MP-18 adds backend-enforced Free and Premium entitlement boundaries without activating payments. Free accounts receive 30 monthly AI credits; Premium receives a configurable 300-credit allowance. Credit allocations, deductions and refunds are stored in an immutable ledger, while the current account stores the balance and renewal date. Atomic balance updates prevent concurrent overspending, allocation keys prevent duplicate monthly grants, and failed provider requests refund the eligible deduction.

The effective entitlement service combines an active, unexpired subscription with a separate complimentary grant. The configured owner bootstrap requires a verified email match and creates a persistent owner grant keyed to the user ID. It does not create a payment transaction or expose the configured owner email to clients. Admins can inspect grant/account counts and grant or revoke ordinary complimentary Premium access through protected, CSRF-checked, audited routes.

Premium AI uses a stronger planning system instruction while retaining the same read-only tools, ownership scoping, safety limitations and provider allowlist. The account endpoint exposes plan, credits, renewal date and safe Premium benefits; the account shell displays this information. Pricing shows actual features and remains honest while payments are disabled.

## Provider verification

- Groq: real minimal response passed with the configured current model; authenticated conversation creation, AI response, persistence and retrieval passed.
- Gemini: current request timed out within the configured provider timeout; no success is claimed.
- OpenRouter: free-model catalog was reachable, but the selected free model returned a rate-limit response; no paid fallback was used.

## Verification

- Backend checks passed.
- Backend tests: 31 passed.
- AI integration probe passed with `providerResponse`, credit status, failed-request refund behavior, and owner complimentary entitlement checks.
- Frontend lint passed with no warnings.
- Browser and production-build verification remain blocked by the managed Windows `spawn EPERM` restriction.

## Payment and safety boundaries

`PAYMENTS_ENABLED=false` remains in effect. No checkout, transaction, automatic top-up, paid AI fallback, or payment secret was added. Provider keys remain server-side. The owner grant is complimentary and is not represented as a fake payment.

## Security note

A diagnostic command accidentally printed raw secret-bearing environment lines during earlier provider investigation. The values are not included here; all affected provider keys should be rotated before further use.
