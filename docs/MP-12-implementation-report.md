# MP-12 — Travel Safety & Emergency Intelligence

## Status

Implemented and remediated MP-12 foundation and UI; external live-data integrations remain explicitly unavailable until configured and verified. MP-13 was not started.

## Implemented

- Authenticated, owner-scoped safety profiles with trusted contacts and saved destination metadata.
- Source-tagged emergency directory with verified US, UK, EU 112, and Pakistan police/rescue/fire coverage and honest partial/unavailable states elsewhere.
- Emergency, embassy, alert, and nearby-resource API boundaries.
- SOS review flow with selected trusted contacts, explicit location choice, prepared/sending distinction, and a manual SMS fallback; it never calls, sends, or silently shares location.
- Local offline safety-card storage with timestamps, minimised contact data, reload persistence, and a clear-data control.
- Responsive Safety Center at `/safety` with overview, directory, nearby permission fallback, embassy, alerts, contacts, and offline views.
- Existing AI Companion now has allowlisted read-only safety emergency and alert context tools.
- Central Tailwind-owned styling in `frontend/src/styles/globals.css`.

## Classification

| Area | Result |
| --- | --- |
| Backend routes/models/ownership | Implemented and syntax-tested |
| Emergency catalog | Implemented and tested; verified entries are source-linked, coverage is partial |
| SOS delivery | Manual preparation/fallback implemented; external delivery provider unconfigured |
| Embassies, live alerts, nearby resources | Safe unavailable foundation; provider not configured |
| Offline card | Implemented locally with clear control; browser E2E not configured |
| AI safety tools | Implemented and unit-tested; live provider response unverified |
| Performance/browser screenshots | Not measured in this environment |

## Verification evidence

- `npm run check` — passed, including safety controller, model, route, service, and test syntax.
- `npm --prefix backend test` — 24 passed, 0 failed.
- `npm --prefix frontend run lint` — passed with no warnings or errors.
- `npm --prefix frontend run build` — failed before compilation with the pre-existing Windows Next.js `spawn EPERM` error.
- Browser/mobile screenshots and live MongoDB/provider probes — not available in this environment.

## Sources

The catalog references European Commission 112 guidance, GOV.UK emergency-number guidance, USAGov emergency guidance, and Government of Pakistan emergency guidance. The product never presents an unverified number as official. Pakistan entries are partial and may vary by province.

## Known blockers

The existing MongoDB Atlas Node.js SRV DNS issue and Windows Next.js `spawn EPERM` production-build issue remain separate environment blockers. Live alerts, embassy records, facility search, delivery providers, and real browser verification require approved providers/credentials and were not falsely simulated.
