# Maps and weather setup

No API credentials are required for the default integrations.

1. Copy the existing backend environment file as usual; do not replace `.env`.
2. Keep `WEATHER_ENABLED=true` for Open-Meteo current/daily forecasts and geocoding.
3. Keep `ROUTING_ENABLED=false` unless the deployment has approved OSRM access and accepts its public-service limits.
4. Start the backend normally. Destination detail, trip detail, and the dashboard will show live values when available and clear unavailable/cached states otherwise.

The map is an OpenStreetMap embed generated from curated coordinates. There is no map token or paid-provider assumption. A browser location request appears only after the user presses “Use my location”; denial, timeout, and unsupported browsers fall back to manual destination selection.

Provider references: [Open-Meteo forecast documentation](https://open-meteo.com/en/docs), [OSRM API documentation](https://project-osrm.org/docs/), and [OpenStreetMap export documentation](https://wiki.openstreetmap.org/wiki/Export).
