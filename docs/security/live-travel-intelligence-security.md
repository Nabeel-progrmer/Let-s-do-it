# Live travel intelligence security

- Provider origins are constants, not user-controlled URLs; arbitrary proxying and SSRF are not exposed.
- Coordinates are range-checked, query strings are bounded, requests time out after eight seconds, and response bodies are capped at 1 MB.
- Weather responses are cached for fifteen minutes. If refresh fails, the last known response is labelled stale; there is no zero-valued or fabricated fallback.
- Trip intelligence queries enforce authenticated trip ownership. AI tools use curated destination IDs and owned trip records.
- Map iframes use only server-generated OpenStreetMap embed URLs.
- Browser geolocation is opt-in per click, not continuous, not stored, and not sent to the backend.
- No provider credentials are printed to logs or returned to clients. TLS verification is unchanged.
