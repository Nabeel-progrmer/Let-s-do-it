# Travel safety security

Trusted contacts are protected by `requireAuth` and queried by the authenticated owner only. Input is bounded by Mongoose schemas and controller limits. SOS preparation returns only selected contact names and phone numbers to the authenticated owner and does not transmit location or contact data to a provider. Offline storage contains the selected country card and minimised contact names/phones only; precise location is never retained. The user can clear the card.

Review before enabling external alerts, maps, embassy data, or messaging: provider allowlists, licensing, SSRF controls, timeout and response limits, audit-safe logs, consent, deletion, and delivery receipts. A successful UI state must require an actual provider success response.
