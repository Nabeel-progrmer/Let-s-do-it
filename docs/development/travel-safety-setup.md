# Travel safety setup

Run the existing backend and frontend commands, then sign in and open `/safety`. The current catalog is intentionally limited to source-linked US 911, UK 999/112, and EU 112 entries. Add new countries only after reviewing an authoritative source and freshness policy.

The catalog currently covers source-linked US, UK, EU 112, and Pakistan police/rescue/fire entries, with partial coverage explicitly shown. Future live providers should be server-side, timeout-bounded, response-size-limited, source-attributed, and cached with stale indicators. Do not put provider credentials in Next.js or browser code. A delivery provider is not configured; the SOS UI must continue to report prepared-not-delivered.
