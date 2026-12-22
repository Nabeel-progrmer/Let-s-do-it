# Live travel intelligence architecture

MP-09 adds a read-only intelligence layer over curated destination and owned trip data.

- `liveIntelligence.js` owns coordinate validation, fixed-provider HTTP calls, timeouts, response limits, weather caching, stale fallback, and explicit unavailable states.
- OpenStreetMap embed URLs are generated server-side from validated coordinates; the client never accepts arbitrary iframe URLs.
- Open-Meteo supplies current and daily weather/geocoding data. OSRM routing is available only when `ROUTING_ENABLED=true`.
- `/api/intelligence/destinations/:id` is public for curated destinations; `/trips/:tripId` requires ownership authentication.
- AI tools can read destination weather and route estimates, but have no write capability and do not receive arbitrary external URLs.
- Live data never overwrites destinations, trips, itinerary entries, budgets, or expenses.
