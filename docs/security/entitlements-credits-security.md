# Entitlements and credits security

- Credit balance changes are server-side only and use atomic MongoDB updates.
- Allocation and request identifiers prevent duplicate monthly grants and duplicate deductions/refunds.
- Failed AI requests refund their eligible credit and never create a fabricated assistant message.
- Subscription status and period expiry are checked server-side.
- Owner Premium requires verified email bootstrap and persists by user ID after grant creation.
- Admin complimentary grants require authenticated admin authorization, CSRF, and audit logging.
- Client requests cannot select an endpoint, API key, plan entitlement, owner privilege, or credit balance.
- Provider keys, owner configuration and payment values are never returned by account APIs.
