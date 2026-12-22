# MP-19 payment setup

Payments are disabled by default and remain disabled until the owner explicitly approves a provider after the research checklist is complete.

## Environment

Backend-only values:

```text
PAYMENTS_ENABLED=false
PAYMENT_PROVIDER=
PAYMENT_CURRENCY=USD
```

Provider credentials and webhook secrets must never be placed in frontend environment variables. No provider-specific credentials are currently supported by the application because no gateway has been approved and integrated.

## Activation checklist

1. Confirm a legitimate Pakistan merchant account and required documents with the selected provider.
2. Confirm settlement currency/account, international acceptance, recurring billing, fees, refunds and disputes.
3. Obtain sandbox credentials and provider webhook/signature documentation.
4. Implement and test the provider adapter without storing card data.
5. Verify hosted checkout amount/currency against the server plan definition.
6. Verify signed, idempotent, replay-safe webhooks in sandbox.
7. Verify activation, renewal, failure, cancellation, expiry and refund lifecycle.
8. Set `PAYMENTS_ENABLED=true` and the approved provider only after explicit owner approval.

The current provider-neutral implementation deliberately returns an honest unavailable response when checkout or webhooks are called. It never creates a fake transaction, subscription or Premium entitlement.
