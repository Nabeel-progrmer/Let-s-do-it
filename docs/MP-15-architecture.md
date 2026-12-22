# MP-15 architecture

MP-15 extends the existing modular monolith with billing, partner, marketplace and administration boundaries.

## Models

`SubscriptionPlan` stores plan metadata, `UserSubscription` stores one server-owned entitlement state per user, `PaymentTransaction` stores integer minor-unit financial records, and `PaymentWebhookEvent` provides provider/event idempotency. `PartnerApplication` and `PartnerProfile` separate review from approved business identity. `MarketplaceListing` exposes only published reviewed listings and `MarketplaceInquiry` records authenticated requests. `AdminAuditLog` records privileged actions.

## Payment boundary

`billingController.checkout` refuses checkout unless `PAYMENTS_ENABLED=true` and a verified provider adapter is present. No frontend state can activate Premium. Future adapters must verify provider signatures, persist an idempotency key, transition the transaction only after confirmation, and then update `UserSubscription`.

## Authorization

Admin routes use `requireAuth` and `requireAdmin`; account role is stored server-side on `User`. Partner applications are owner-scoped. Marketplace reads are public only for `published` listings; inquiries require authentication and CSRF protection.
