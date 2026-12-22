# MP-19 payment provider research

Research date: 2026-12-19. Sources are official provider documentation/pages where available. No merchant account was created and no payment credentials were requested or used.

## Comparison

| Provider | Pakistan onboarding | Recurring subscriptions | International customers | Sandbox/webhooks | Finding |
|---|---|---|---|---|---|
| Safepay | The official API documentation describes merchant onboarding but does not publish a definitive eligibility checklist, fees, or settlement approval for this project. Direct confirmation is required. | Documented `subscription` mode and saved-card/network-token flows. | Not confirmed for this merchant; obtain acquiring/currency confirmation. | Official docs describe sandbox and test credentials; webhook/signature details and production limits require merchant onboarding review. | Best technical candidate, pending Pakistan merchant, currency, fee, refund and webhook confirmation. |
| Premier PayFast Pakistan | Official developer docs require merchant onboarding credentials; approval documents, fees and settlement currencies were not publicly definitive in the reviewed page. | Official API documents tokenization and recurring transactions, including scheduled recurring charges. | Not confirmed; ask provider about international card acceptance and settlement. | Official docs state API v2.3 and sandbox availability; status must be polled and security/HMAC is documented. | Strong Pakistan-focused candidate, pending commercial and webhook/reconciliation confirmation. |
| Stripe | Pakistan is not listed in Stripe's current supported business countries. Stripe's official guidance requires a legal entity, tax ID, physical location and bank account in a supported country. | Stripe supports subscriptions where the merchant country is supported, but this does not make Pakistan onboarding available. | Customers can be international for supported merchant countries. | Mature sandbox/webhook ecosystem, but not selected because Pakistan merchant eligibility is not verified. | Not suitable without a legitimate supported-country entity; no workaround is recommended. |
| JazzCash | Official payment-gateway page provides a merchant contact/application flow, but does not establish subscription onboarding or international settlement for this project. | The reviewed official page documents payment gateway and Raast/QR flows, not a verified recurring subscription API. | Not confirmed. | Payment gateway is advertised; recurring webhook and sandbox details were not verified. | One-time/local payment candidate, not currently suitable for monthly subscriptions. |
| Easypaisa | Official merchant portal advertises online payments and merchant onboarding; detailed eligibility and settlement terms require provider contact. | Official portal mentions subscriptions in MiniApps, but no public API contract sufficient for this integration was verified. | Not confirmed. | Merchant portal/payment links are documented; subscription webhook/API details require confirmation. | Needs provider confirmation before selection. |
| PayPal | Pakistan merchant receiving eligibility and recurring-subscription availability were not confirmed from an official Pakistan-specific source during this research. | Not claimed. | Not claimed. | Not selected. | No integration until official eligibility is verified. |

## Recommendation

Keep payments disabled. Start commercial verification with Safepay and Premier PayFast in parallel, asking each for: Pakistan merchant eligibility for this owner/business structure, required identity/business documents, PKR/USD settlement accounts, international card acceptance, recurring billing availability, fees/MDR, taxes, refunds/disputes, webhook signature/replay guidance, sandbox access, and production approval requirements.

Safepay is the first technical candidate because its official API reference explicitly documents sandbox environments, payment sessions and subscription mode. Premier PayFast is the strongest Pakistan-focused alternative because its official API documents sandbox, tokenization, 3-D Secure and recurring transaction endpoints. Neither is selected or integrated until onboarding and commercial terms are confirmed.

## Sources

- Safepay API Reference: https://apidocs.getsafepay.com/
- Premier PayFast Developer API Documentation: https://uat.premierpayfast.com/developers/
- Stripe global availability: https://stripe.com/global
- Stripe account requirements: https://support.stripe.com/questions/requirements-to-open-a-stripe-account-in-another-country
- JazzCash payment gateway: https://www.jazzcash.com.pk/accept-payments/payment-gateway
- Easypaisa merchant portal: https://merchantportal.easypaisa.com.pk/

No fees, Pakistan eligibility, settlement currency, recurring capability or refund policy is treated as confirmed unless the provider confirms it for this project in writing.
