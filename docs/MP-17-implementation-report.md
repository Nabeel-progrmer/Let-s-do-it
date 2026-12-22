# MP-17 implementation report

## Implemented in this phase

- Restricted the service worker to an explicit public navigation/asset allowlist. API, RSC/data, query-string, cookie-bearing and authorization-bearing requests are not cached.
- Replaced origin-wide cache deletion with deletion of only `lets-do-it-*` caches and bounded the public runtime cache to 40 entries.
- Added IndexedDB v2 account scoping for private offline records. Existing v1 records are intentionally quarantined by recreating the store because their ownership is unknowable.
- Added account-aware private pack writes, account-aware reads/deletes, per-account logout cleanup, and preserved public pack availability.
- Added client request IDs, 15-second request aborts, structured status/code/requestId errors, and backend request correlation with redacted URL-path logging.
- Added graceful SIGINT/SIGTERM backend shutdown.
- Stabilized arcade best-score recording with a ref-backed callback so score ticks do not recreate the runner interval.
- Added MP-17 documentation and launch status.

## Evidence matrix

| Area | Implementation | Automated verification | Runtime verification | Status |
|---|---|---|---|---|
| MP-01–MP-12 | Existing features | Existing backend suite and checks | Backend live; frontend unavailable | Partially verified |
| MP-13 groups | Existing feature set | Existing group/permission tests | Browser unverified | Partially verified |
| MP-14 passport/memory | Existing feature set plus passport map | Existing passport-memory tests | Browser unverified | Partially verified |
| MP-15 monetization | Existing safe payment-disabled architecture | Existing monetization tests | External payments disabled | Verified safe mode |
| MP-16 PWA/offline | Service worker, IndexedDB, offline and arcade routes | Lint and syntax pass | Browser/PWA unverified | Partially verified |
| MP-17 security fixes | Implemented above | Lint, backend check, 29 tests pass | API health/request ID verified | Partially verified |

## Commands and results

- `npm run lint` — passed with no warnings.
- `npm --prefix backend run check` — passed.
- `npm --prefix backend test` — 29 passed, 0 failed.
- `npm --prefix backend run diagnose:mongodb-dns` — local `127.0.0.1` SRV lookup failed; both configured fallback resolvers succeeded.
- `curl.exe -i http://localhost:4000/api/health` — HTTP 200, backend request ID present.
- `npm --prefix backend start` — reached Atlas connection, then could not bind because port 4000 was already occupied by the running backend (`EADDRINUSE`).
- `npm --prefix frontend run dev` — blocked before serving by Next.js `spawn EPERM`.
- `npm run build` — blocked before compilation by Next.js `spawn EPERM` in `jest-worker`.

## Launch decision

MP-17 is not fully accepted or production-ready. The critical unresolved gate is frontend runtime/build execution on this Windows/OneDrive environment. Browser PWA, route, accessibility, performance and end-to-end private-data verification remain unverified.

## Final runtime recovery finding

The failure is not proven to be caused solely by OneDrive. A direct Node child-process probe from the repository returned `EPERM` for `spawnSync(process.execPath, ...)`, while the backend itself can listen and serve. This indicates a Windows/managed execution-policy restriction affecting child-process creation. The exact policy owner remains external to the repository; no security protection was disabled.

## Final issue-resolution matrix

| Issue | Root cause/evidence | Fix implemented | Automated test | Browser verified | Status |
|---|---|---|---|---|---|
| Theme toggle | Previous toggle only switched day/night and ignored system mode | Added Light/Dark/System selection, persistence, system preference resolution and legacy-value normalization | 6 direct theme assertions; lint passed | No | Implemented, browser blocked |
| Arcade games | Final game routes needed functional regression coverage | Preserved exactly four games and cleaned removed-game references; dungeon/route are deterministic | Lint and static route scan | No | Implemented, browser blocked |
| Global AI Agent visibility | Root mount exists but runtime could not be visually inspected | Kept root mount, route-aware prompts and provider-disabled state | Lint passed | No | Implemented, browser blocked |
| Terms & Conditions | Placeholder page | Added structured product-accurate legal content | Lint passed | No | Implemented, browser blocked |
| Privacy Policy | Placeholder page | Added architecture-accurate privacy/data-flow content | Lint passed | No | Implemented, browser blocked |
| Pricing | Safe-mode pricing existed but needed clearer product/legal context | Preserved server pricing and disabled checkout; promotion remains configuration-controlled | 29 backend tests; lint passed | No | Implemented, browser blocked |

## Theme and contrast final fix

The theme regression came from a day/night-only control and mismatched `data-theme` selectors. The Header now exposes Light, Dark and System modes, persists the normalized choice, responds to system preference changes, and accepts legacy `day`/`night` values. Shared CSS tokens now use the resolved `light`/`dark` theme and enforce the semantic foreground token on light and dark card/sand surfaces so inherited white text cannot remain on a light card.

Verification: lint passed and `frontend/test/theme.test.mjs` passed six direct assertions covering legacy normalization, explicit modes, system resolution and persistence behavior. Browser contrast inspection and measured WCAG results remain pending because the Next.js runtime/build is blocked by the documented Windows `spawn EPERM` restriction.

## AI Companion recovery and final UI correction

The reported `Failed to fetch` path was traced from both Companion UIs through `apiRequest`, the authenticated conversation routes, persistence, orchestration and provider adapters. The backend was reachable at `http://localhost:4000` and its health endpoint returned 200; CORS allowed the configured frontend origin, while the current environment does not enable an AI provider. The defect was that browser network errors were surfaced raw while structured provider-disabled errors lacked a user-facing mapping. Both chat UIs also cleared the draft before the request completed.

The API client now normalizes unreachable-network failures. Conversation provider failures return status-specific responses for disabled/unavailable providers, rate limits, timeouts and network failures. The floating Agent and full Companion prevent duplicate submissions, stop loading in `finally`, preserve the unsent draft after failure, show honest retryable messages, and never append a fake assistant response. Authentication, CSRF, ownership checks and provider allowlisting remain unchanged.

The official `/public/icon.svg` asset is used by the reusable `BrandLoader`, integrated into the account shell, Companion loading, and Agent response waiting state, with reduced-motion support and no new dependency. Static UI review covered dashboard, explore/detail, trips/planner, budget/expenses, Companion, groups/detail, passport, memory, language, safety, offline/settings, arcade, pricing and account feature surfaces. Browser screenshots and interaction checks remain unverified because Next.js cannot start/build in this managed Windows environment (`spawn EPERM`).

Current verification: frontend lint passed with no warnings, backend checks passed, backend tests passed 31/31, theme assertions passed 6/6, and the authenticated AI integration probe returned a genuine Groq response.

## Google Login temporary removal and AI provider activation

Google Login is temporarily disabled, not permanently deleted. The login/registration form now contains only email/password controls; the Google button component and separator were removed. The existing OAuth controller remains isolated, but initiation and callback return HTTP 503 with `GOOGLE_LOGIN_DISABLED`. Google environment variables remain optional and blank in `.env.example`; email/password sessions, refresh rotation, CSRF and logout are unchanged.

Provider diagnosis found `AI_ENABLED=false` and an incorrectly cased `AI_PROVIDER=Groq`; the registry requires lowercase provider identifiers. The backend now uses `AI_ENABLED=true`, `AI_PROVIDER=groq`, and current model names in the local environment. Groq (`qwen/qwen3.8-27b`) returned a genuine minimal `OK` response and the authenticated conversation probe persisted both user and assistant messages. Gemini (`gemini-flash-latest`) timed out within the configured request window. OpenRouter’s free-model catalog was reachable, but its selected free model returned a rate-limit response. No paid fallback was introduced.

Security note: a diagnostic command accidentally printed raw secret-bearing `.env` lines during investigation. The values are not reproduced in this report; all affected provider keys should be rotated before further use.
