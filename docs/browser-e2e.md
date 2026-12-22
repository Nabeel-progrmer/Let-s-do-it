# Browser verification strategy

The repository currently has no Playwright, Puppeteer, Cypress, or installed browser-driver dependency. Adding a browser framework would require dependency installation and was not performed under the zero-budget/no-unnecessary-dependency constraint. Therefore browser E2E is **blocked/unverified**, not claimed as passed.

When a permitted browser runner is available, execute the following matrix at desktop and mobile viewports:

1. Registration, verification-token states, login, refresh, logout, and password recovery.
2. Public destination discovery, detail, save, and comparison flows.
3. Authenticated dashboard, trip create/edit/delete, budget, expenses, and ownership denial.
4. AI disabled/provider-unavailable states and draft preservation.
5. Groups, invitations, messages, polls, and role restrictions.
6. Safety catalog, location-denied state, and prepared-only SOS behavior.
7. Offline guide download, reload, service-worker update, clear-all, and private-pack account isolation.
8. Settings, export, deletion confirmation, and unauthenticated redirects.

Each journey must record viewport, browser version, backend configuration, whether providers were mocked, HTTP status, and failure/empty-state behavior. A browser test must not convert a missing provider into a simulated success.
