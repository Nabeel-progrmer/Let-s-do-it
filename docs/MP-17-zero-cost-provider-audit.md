# MP-17 zero-cost provider audit

| Capability | Current behavior | Mandatory paid service? | Launch note |
|---|---|---|---|
| AI | Provider registry disabled unless configured | No | Show unavailable state when disabled |
| Payments | Explicit disabled/unavailable adapter | No | Never fabricate checkout success |
| Email | Existing provider is optional | No | Verification/recovery delivery needs configuration |
| MongoDB | Existing configured Atlas URI and DNS fallback | Not assumed | Live connection observed in this environment |
| Maps/routing | Existing optional architecture | No | Do not claim live routing when disabled |
| Weather/currency | Existing optional integrations/local fallbacks | No | Respect provider terms/quotas |
| Language | Local phrase catalog | No | Cloud translation is not claimed offline |
| PWA/arcade | Local browser APIs and original assets | No | Works without paid services after browser verification |

No new paid SDK, advertisement, tracker or mandatory external provider was introduced in MP-17.
