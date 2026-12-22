# MP-03 — Global UX, internationalization and accessibility

## Baseline audit

- The frontend had `languageData.js` and a phrasebook, but no centralized UI translation provider, locale persistence, or document direction management.
- Navigation, PWA update messaging, loading states, and the AI companion contained hardcoded English.
- Date displays used browser-default `toLocaleString()` in places and did not consistently accept a user timezone.
- Backend money utilities already use minor units; this work preserves that contract and adds display-only `Intl.NumberFormat` helpers.
- Service-worker caching is public-only and versioned. Authenticated API responses are excluded from caches.
- Existing app architecture, APIs, records, and payment-disabled behavior are unchanged.

## Implemented

- Added `frontend/src/lib/i18n.js`: centralized English/Urdu dictionaries, fallback behavior, RTL detection, date/time and currency display helpers.
- Added `LocaleProvider`: localStorage persistence under `lets-do-it-locale`, document `lang`, and document `dir` updates.
- Added language selection to the global header.
- Localized shared navigation, footer, PWA update banner, loader, and accessibility labels.
- Added keyboard-visible focus styling, reduced-motion handling, semantic live regions, and logical `text-start`/`ms-*` usage in modified UI.
- Added deterministic locale and timezone tests, including a DST-boundary date in `America/New_York`, plus PKR/USD/EUR/GBP/JPY display checks.

## Honest coverage

- Fully translated and verified: English and the shared shell strings in Urdu.
- The phrasebook still contains its existing broader language catalog and requires a separate content QA pass; additional languages are not claimed as fully translated.
- Destination-local itinerary rendering remains component-specific and is not globally normalized yet.
- Automated browser, screen-reader, Core Web Vitals, and device-matrix tests require a browser test runner and were not claimed as run here.

## Verification commands

```text
node --test frontend/test/i18n.test.mjs frontend/test/theme.test.mjs
npm --prefix frontend run build
```

Status: IMPLEMENTED BUT NOT FULLY VERIFIED. The code-level locale foundation and shared-shell behavior are implemented; full product-wide translation, browser accessibility journeys, PWA offline/update verification, and measured performance remain follow-up work.
