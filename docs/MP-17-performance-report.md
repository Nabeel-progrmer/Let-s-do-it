# MP-17 performance report

No real-browser Core Web Vitals measurement was possible because Next.js cannot start in the current environment (`spawn EPERM`). LCP, INP, CLS, bundle size under production compilation, memory use and mobile layout are therefore not claimed.

Implemented lightweight safeguards:

- No new runtime dependency or game engine.
- Service-worker runtime cache cap of 40 entries.
- Arcade intervals are cleared on effect cleanup and runner score recording uses a stable callback.
- API requests have a 15-second timeout.
- Existing backend list routes use pagination/limits and indexed owner queries.

Required follow-up in a browser-capable workspace: Lighthouse/mobile measurements, route bundle inspection, offline storage quota test, and a bounded API load test. No 1,000-user capacity claim is made.
