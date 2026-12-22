# Destination data setup

MP-04 runs with a lightweight curated seed catalog and requires no paid API or external destination key. Every record includes a source label and last-updated value; unknown fields are represented as unavailable in the UI.

Future providers should be added behind `backend/src/services/destinationProvider.js` and must document licensing, attribution, rate limits, caching, freshness, failure behavior, and commercial-use terms. Do not add arbitrary image hotlinks. The current catalog has no external image URLs and uses a neutral UI fallback.

The public API is available at `/api/destinations`, `/api/destinations/:id`, `/api/destinations/compare`, and `/api/destinations/recommendations`.
