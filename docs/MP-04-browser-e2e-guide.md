# MP-04 Browser E2E and reliability guide

## Current environment

The repository has no browser runner dependency and no Chrome, Edge, Chromium, Playwright, Puppeteer, or Cypress executable available in the current environment. Browser claims therefore remain unverified. This is an environment blocker, not a test pass.

## Recommended setup when a browser runner is approved

Use Playwright with an isolated test configuration and a dedicated non-production MongoDB database. Start the backend and frontend on local ports, mock unavailable AI/email/exchange-rate providers at the network boundary, create unique test users per run, and retain screenshots and traces only under a local test-artifacts directory.

Required helpers:

- `createIsolatedUser()` and `loginAs()` for two independent users.
- `resetTestDatabase()` scoped only to the test database.
- `mockUnavailableProviders()` for AI, email, and exchange rates.
- `captureFailureArtifacts()` for screenshot, trace, console, and failed-request output.
- `assertPrivateRouteDenied()` for ownership boundaries.

## Coverage matrix

| Area | Planned journeys | Current evidence |
| --- | --- | --- |
| Authentication | register, login, logout, recovery, verification, persistence | Backend unit/regression tests only |
| Discovery | explore, detail, save, compare | Provider unit tests only |
| Trips | create, edit, multi-destination, invalid ownership | Backend validation tests only |
| Budget | budget, expense, splits, currency errors | Backend money/validation tests only |
| AI | disabled provider, retry, credits | Backend AI tests; no browser evidence |
| Groups | roles, invitations, messaging, polls | Backend permission tests; no browser evidence |
| Safety/passport/memory | load, empty, mutations | No browser evidence |
| PWA | install, offline, reconnect, update, private-data clearing | Static service-worker review only |
| Accessibility | keyboard, focus, labels, contrast, announcements | Static code review only |
| Responsive | 320, 375, 390, 768, 1024, 1366, 1920 px | No viewport screenshots |

## Safe execution requirements

Never point the browser suite at production or a real user's database. Keep payments disabled. Do not turn provider failures into mocked success responses; mock only the boundary and assert the user-facing unavailable state.

## Exact checks currently available

```text
cd frontend
npm test
npm run lint
npm run build

cd backend
npm run check
npm test
```

Current MP-04 status: **BLOCKED for critical browser-level evidence** and **IMPLEMENTED BUT NOT FULLY VERIFIED** for the existing server-side regression suite and static reliability review.
