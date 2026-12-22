# MP-14 security

- Passport and memories require the existing authentication middleware.
- Every query is owner-scoped; cross-user IDs return not found rather than data.
- CSRF is required for all mutations.
- Visit creation accepts only destinations from the existing curated catalog and always requires an explicit user action and visit date.
- Saved destinations and planned itinerary entries do not create visit records.
- Trip/conversation memory references are checked against the authenticated owner.
- Memory content is bounded to 1200 characters, categories are allowlisted, and updates increment a version.
- Memory-disabled users contribute no memory context to AI prompts.
- AI memory context is bounded, relevant-only, marked untrusted, and cannot modify data.
- No precise location tracking or automatic visit inference is introduced.
- No secrets are logged or returned by these routes.
