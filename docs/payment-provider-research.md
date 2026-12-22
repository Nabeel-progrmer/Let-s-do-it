# Payment Provider Research

Verification date: 2026-12-21

Status: **Research only; no provider is approved or enabled.**

## Stripe

Stripe's official global availability list does not list Pakistan as a supported business location. Stripe also states that an account opened in another country requires a legal entity, tax ID, physical location, phone number and physical bank account in that supported country. A Pakistan-based business therefore cannot be treated as directly eligible without a separately verified supported-country entity and Stripe approval.

Sources:

- [Stripe global availability](https://stripe.com/global)
- [Stripe requirements for an account in another country](https://support.stripe.com/questions/requirements-to-open-a-stripe-account-in-another-country?locale=en-US)

## PayFast Pakistan

PayFast's official material identifies it as a Pakistan payment processor and describes merchant onboarding. The reviewed material does not establish that this project has a merchant account, recurring subscription product, exact webhook contract, refund approval or support for the required low-value USD recurring plans. Those items require direct merchant verification and sandbox documentation before integration.

Source:

- [PayFast Google Pay / web checkout material](https://gopayfast.com/wp-content/uploads/google-pay-developer-doc.pdf)

## PayPal

PayPal publishes Pakistan business fee information, but fee availability is not proof that this project is eligible for merchant onboarding, recurring billing or settlement in the required account configuration. Direct account approval and product-specific recurring billing support must be confirmed with PayPal before implementation.

Source:

- [PayPal Pakistan business fees](https://www.paypal.com/pk/business/paypal-business-fees)

## Decision

The application remains payment-disabled. No gateway adapter, checkout success path, webhook activation path or recurring charge path has been fabricated. The backend now has a provider-independent adapter contract and exact plan/entitlement definitions, ready for a provider only after merchant approval, credentials, signed webhook documentation and end-to-end sandbox evidence exist.
