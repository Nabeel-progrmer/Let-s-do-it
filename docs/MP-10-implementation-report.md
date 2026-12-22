# MP-10 — Location-Aware Living Interface & Dynamic Scenic Wallpapers

## Executive summary

Implemented the Let’s Do It brand surface and a reusable, privacy-preserving scenic wallpaper experience. The public home page now has a cinematic local scenic panel with stable daily selection, explicit location personalization, manual controls, metadata, attribution/licensing labels, and static/offline fallbacks.

## Implemented

- Rebranded visible header, metadata, manifest, and social preview to **Let’s Do It**.
- Added original symbolic logo, favicon, manifest icon, and social preview SVG assets.
- Added four original local scenic illustrations covering coast/ocean, city/culture, mountains/forest, and polar regions.
- Added provider-neutral wallpaper catalog metadata and reusable `WallpaperExperience` component.
- Added deterministic daily rotation, manual previous/next, randomize, static mode, clear region, manual region selection, and broken-image fallback.
- Added explicit one-shot coarse geolocation inference with denied/timeout/unsupported handling.
- Added contrast overlays, keyboard buttons, alt text, responsive layout, reduced-motion CSS, and no blocking external image request.

## Geographic coverage

The catalog supports worldwide inputs and broad fallbacks. Known hints prioritize Pakistan/India/England/Denmark/Turkey, Antarctica, ocean, and island regions; all other inputs use the global catalog. The artwork is deliberately described as broad scenery rather than an unverified exact landmark.

## Image sources and licensing

All initial images are original SVG artwork created in this repository and labeled accordingly. No paid API, scraping, arbitrary hotlink, or unverified landmark claim was introduced.

## PWA and offline behavior

The selected artwork is local and remains available offline after the app shell is cached by the browser. The manifest now uses the Let’s Do It identity. A service worker/cache layer was not added because none existed in the current PWA foundation; the browser cache provides the safe baseline without downloading the catalog.

## Privacy

Location is never requested automatically. The explicit action converts coordinates to a coarse region in memory, stores only the resulting region preference locally, and does not send GPS to an image provider. Guests can use all wallpaper controls.

## Verification

- Frontend lint: passed with two existing-style Next.js `<img>` performance warnings for the local logo and wallpaper asset.
- Backend regression suite: previously 20 tests passed before MP-10; no backend behavior was changed.
- Live MongoDB integration: remains blocked by the MP-04.1 Node.js Atlas SRV DNS issue.
- Next.js production build: remains blocked by the known Windows `spawn EPERM` worker failure; not claimed fixed.
- Dedicated browser performance/LCP/INP measurements: not executed in this environment.
- Dedicated automated browser accessibility/location permission tests: not executed in this environment.

## Known limitations and manual setup

Authenticated wallpaper preferences currently use the existing browser-local preference path; no new user schema or database write was introduced. Future approved imagery should be added with explicit license metadata and responsive variants. A real-device Lighthouse run should measure LCP, INP, CLS, and mobile cache behavior before production launch.

MP-11 and translation/voice functionality were not started.
