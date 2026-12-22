# MP-09 — Maps, Weather & Live Travel Intelligence

## Scope and outcome

MP-09 adds provider-neutral, read-only live travel context while preserving MP-01 through MP-08. It does not start MP-10, add fake data, or mutate trips from provider responses.

## Changes

- Added validated live intelligence services for OpenStreetMap embeds, Open-Meteo weather/geocoding, and optional OSRM routing.
- Added destination, owned-trip, route, and geocode API endpoints under `/api/intelligence`.
- Added destination detail maps/weather, trip planner destination snapshots, and a dashboard next-trip weather snapshot.
- Added explicit one-shot browser geolocation permission handling with denial/timeout/manual fallback.
- Added read-only AI weather and route tools using curated IDs and freshness/unavailable metadata.
- Added caching, stale indicators, fixed provider allowlists, timeout/response limits, and route configuration.

## Diagnostics and tests

- Backend syntax check: run `npm --prefix backend run check`.
- Backend test suite: run `npm --prefix backend test`; MP-09 adds coordinate, trusted-map, and disabled-routing coverage.
- Frontend lint: run `npm --prefix frontend run lint`.
- Real weather/provider integration is environment-dependent and intentionally reports unavailable rather than fabricating values.
- Existing MongoDB Atlas live integration remains dependent on the MP-04.1 Node DNS resolver workaround; no credentials or `.env` values were changed.
- The known Windows frontend production-build blocker remains `spawn EPERM` from Next.js worker creation, separate from MP-09 code.

## Remaining blockers

If weather/geocoding is unavailable, verify outbound HTTPS/DNS access to `api.open-meteo.com` and `geocoding-api.open-meteo.com`. If routing is needed, explicitly enable `ROUTING_ENABLED` only after approving OSRM availability and usage limits. For MongoDB Atlas, continue the MP-04.1 Windows DNS steps: compare `Resolve-DnsName -Type SRV _mongodb._tcp.cluster0.pm027p2.mongodb.net` with the Node diagnostic, inspect `Get-DnsClientServerAddress`, try an approved DNS server on the active adapter, and check VPN/firewall/endpoint DNS filtering. Live database integration is blocked until Node can resolve the SRV record.
