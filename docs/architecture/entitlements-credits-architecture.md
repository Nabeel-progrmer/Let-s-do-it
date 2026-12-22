# Entitlements and AI credits architecture

`entitlementService` is the backend authority for effective plan resolution. It accepts active, unexpired subscriptions and persistent complimentary grants; client-provided plan, role, email or balance values are never trusted. The owner bootstrap requires the configured server-side owner email to match a verified account, then persists a user-bound complimentary grant.

`AiCreditAccount` stores one current monthly balance per user. `AiCreditLedger` stores allocation, deduction and refund history with unique request identifiers. Monthly renewal uses a UTC month key and an atomic conditional update. AI requests atomically deduct one credit before orchestration and refund it when provider execution or assistant persistence fails. A request with insufficient balance returns `AI_CREDITS_EXHAUSTED` without invoking a provider.

The account endpoint and authenticated AI status endpoint expose only safe plan and credit metadata. Administrative grant/revoke operations require the existing admin middleware, CSRF for mutations, and create audit records. Payment-disabled checkout never creates a subscription or transaction.
