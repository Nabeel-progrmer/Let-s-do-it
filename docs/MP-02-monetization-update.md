# MP-02 Monetization and Entitlement Update

Date: 2026-12-21

## Implemented and tested

The existing payment-disabled architecture was preserved while adding a centralized three-tier plan catalog:

| Plan | Regular price | Launch price | AI credits | Active trips | Saved destinations |
|---|---:|---:|---:|---:|---:|
| Free Explorer | $0 | $0 | configurable, default 30/month | 3 | 20 |
| Travel Plus monthly | $3/month | $0.60 first period | configurable, default 100/month | 10 | 100 |
| Travel Plus annual | $30/year | $6 first period | configurable, default 100/month | 10 | 100 |
| Travel Pro monthly | $9/month | $1.80 first period | configurable, default 300/month | 50 | 500 |
| Travel Pro annual | $90/year | $18 first period | configurable, default 300/month | 50 | 500 |

Promotion prices are calculated as 20% of regular minor-unit prices, which is an 80% discount. The promotion is only enabled when the existing feature flag is true and the configured expiry is in the future. Renewal price remains the regular price.

Backend enforcement added:

- Active trip creation limits by tier.
- Saved destination limits by tier.
- AI credit allowances by tier.
- Backend-resolved plan and limits in billing account responses.
- Public pricing API returns only the Free/Plus/Pro catalog, while legacy `premium` remains compatible for existing grants.
- Subscription plan keys are constrained to known plan variants.
- Provider-independent payment adapter contract defined without inventing a gateway.

## Payment status

Payments remain disabled. There is no real checkout, gateway adapter, verified payment path, signed webhook activation, recurring billing, refund execution or payment receipt generation. This is intentional because merchant eligibility, credentials, provider contracts and sandbox evidence are not available.

Provider research is recorded in `docs/payment-provider-research.md`. Stripe's official supported-country list does not list Pakistan; PayFast Pakistan material confirms merchant onboarding context but does not verify the required subscription/webhook/refund workflow for this application; PayPal Pakistan fee information does not prove account or recurring-billing eligibility.

## Tests

- Backend: **45 passed, 0 failed**.
- Frontend tests: **18 assertions passed** in the previous run.
- Root check: **passed** before the final documentation-only update.
- Frontend lint: **passed with no warnings/errors**.
- Production build: still blocked by Windows `spawn EPERM` when Next.js starts a worker process.
- Browser E2E: not available.
- Live payment sandbox: not run because no approved provider credentials exist.

## Readiness

- Three plan definitions: **Implemented and unit-tested**.
- Separate tier calculation and limits: **Implemented and unit-tested**.
- Backend trip/saved-destination enforcement: **Implemented; database integration not live-verified**.
- 80% promotion arithmetic: **Implemented and unit-tested**.
- Real payment processing: **Not implemented**.
- Webhooks, recurring billing and refunds: **Blocked by provider approval/credentials and external verification**.
- Production payment readiness: **Not ready**.
