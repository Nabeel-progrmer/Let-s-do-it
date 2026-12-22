# MP-06 — Budget & Expense Intelligence implementation report

Date: 2026-12-17  
Status: **Implemented; MongoDB financial API integration verified with the existing process-local DNS diagnostic override. Normal Atlas startup and Next production build remain environment-blocked.**

## 1. Files added or modified

Backend additions:

- `src/models/Expense.js` — owner/trip-scoped expense history model and indexes.
- `src/utils/money.js` — currency allowlist, minor-unit conversion, exact splitting, and safe conversion.
- `src/utils/expenseValidation.js` — budget/expense validation and split reconciliation.
- `src/services/currencyService.js` — Frankfurter/ECB provider with timeout, six-hour cache, stale-rate metadata, and explicit unavailable states.
- `src/controllers/expenseController.js` and `src/routes/expenses.js` — budget, expense, summary, rates, and split APIs.
- `scripts/verify-budget-integration.js` — temporary real API/MongoDB financial probe with cleanup.
- `test/money.test.js` — calculation and custom-split tests.

Modified:

- `src/models/Trip.js` — embedded budget currency, total minor units, allocations, and indexes preserved.
- `src/routes/trips.js` — nested expense routes.
- `package.json` — checks, integration probe, and tests.

Frontend additions/modifications:

- `src/components/FinancialPanel.js` — budget editor, expense CRUD, equal/custom split input, summary, warnings, and rate freshness display.
- `src/components/BudgetPanelLoader.js` — authenticated trip loading wrapper.
- `src/app/trips/[id]/page.js` — financial panel integration.
- `src/app/trips/page.js` — estimated budget shown on trip cards.

Documentation:

- `docs/architecture/budget-expense-architecture.md`
- `docs/development/budget-expense-setup.md`
- `docs/security/financial-data-security.md`

## 2. Database model and indexes

`Trip.budget` stores `currency`, integer `totalMinor`, and integer category allocation records. Existing itinerary and trip ownership fields remain unchanged.

`Expense` stores `trip`, `owner`, title/description, integer `amountMinor`, original three-letter currency, date, category, payer, participants, exact split records, notes, and timestamps.

Indexes:

- Trip existing `{ owner, updatedAt }` and `{ owner, startDate }` indexes.
- Expense `{ owner, trip, expenseDate }`.
- Expense `{ owner, trip, category }`.

## 3. APIs and UI

- `GET/PUT /api/trips/:tripId/expenses/budget`
- `GET/POST /api/trips/:tripId/expenses`
- `PUT/DELETE /api/trips/:tripId/expenses/:expenseId`
- `GET /api/trips/:tripId/expenses/summary`
- `GET /api/trips/:tripId/expenses/currency-rates?from=...&to=...`
- `POST /api/trips/:tripId/expenses/split-preview`

The existing `/trips` list now shows estimated budgets. `/trips/:id` includes budget editing, category allocations, expense history, create/edit/delete controls, equal splitting, custom split entry, converted summary, remaining amount, and over-budget status.

## 4. Financial correctness

- Amounts are converted to integer minor units before storage.
- USD 19.99 stores as 1999; zero-decimal currencies such as JPY use zero decimal places.
- Equal splits allocate remainder fairly: 100 minor units across three people becomes 34, 33, 33.
- Custom splits must sum exactly to the original amount in minor units.
- Original amount and currency are never overwritten by reporting conversion.
- Missing rates never become zero. Summary returns `complete: false`, unavailable currencies, known partial totals, and `remainingMinor: null` when authoritative conversion is incomplete.
- Same-currency conversion uses rate 1 without an external call.

## 5. Currency provider

The service uses the no-credential Frankfurter public API backed by ECB reference rates. It records source and fetched timestamp, uses a five-second request timeout, caches successful rates for six hours, and marks stale cached rates if the provider is temporarily unavailable. Expenses remain recordable when conversion is unavailable.

From this environment, a live `EUR → USD` provider request returned `RATE_UNAVAILABLE`; no invented rate was used. This is classified as an external provider/network limitation. Same-currency summaries and all original-currency expense records remain available.

## 6. Security

All routes use existing authentication and CSRF protection. Every trip and expense query requires the authenticated owner; a user-supplied owner ID is never trusted. Expense IDs are scoped by both trip and owner. Input fields are explicitly normalized, currency codes are allowlisted, monetary ranges are bounded, and Mongoose schemas are strict.

No payment cards, banking credentials, transfers, advertisements, advertising trackers, or payment processing were introduced.

## 7. Test evidence

Passed:

- `npm --prefix backend run check` — backend, financial services, integration probes, and tests pass syntax validation.
- `npm --prefix backend test` — 14 tests passed, including existing auth/Travel DNA/destination/trip regressions, floating-point-safe minor units, exact equal splits, invalid-rate handling, and exact custom split validation.
- `npm --prefix frontend run lint` — no warnings or errors.
- `npm --prefix backend run verify:budget-integration` — passed against real MongoDB through the process-local DNS diagnostic override. It verified budget persistence, expense create/delete, summary retrieval, and 100.00 USD split reconciliation to 10,000 minor units across three participants. Temporary records were cleaned up.

The existing `npm test` process-spawn issue was resolved safely by using Node’s `--test-isolation=none`; tests still execute normally and now pass in this environment.

## 8. MongoDB and Windows blocker status

Normal backend startup remains blocked by the existing local DNS resolver:

```text
querySrv ECONNREFUSED _mongodb._tcp.cluster0.pm027p2.mongodb.net
```

No public DNS resolver was added to production code, no credentials were changed, and no shard hosts were hardcoded. The integration probe uses only a process-local diagnostic override and cleans up all temporary data. Follow `docs/MP-04.1-database-recovery-report.md` for Windows DNS/VPN/security-agent recovery.

The Next production build was attempted once after the MP-06 changes. `next build` reaches optimized build startup and fails when Next’s `jest-worker` calls `ChildProcess.spawn`, returning `Error: spawn EPERM` (`errno -4048`). This is an environment permission/endpoint-security blocker. Frontend lint passes, but production build success is not claimed.

## 9. MP-01 through MP-05 regression status

- Authentication/session/CSRF architecture preserved; backend regression tests pass.
- Travel DNA and destination services remain unchanged and covered by existing tests.
- Saved destinations remain unchanged.
- MP-05 trip CRUD and validation tests remain passing.
- MP-05 real trip API ownership/persistence probe remains available and previously passed.
- No unrelated route redesign or MP-07 work was introduced.

## 10. Remaining issues and manual verification

- Normal Atlas connection: **Blocked by Windows/local DNS configuration; major external blocker.**
- Live exchange-rate retrieval: **Blocked/unavailable in this environment; handled explicitly without fake rates.**
- Next production build: **Blocked by Windows `spawn EPERM`; major environment blocker.**
- Browser E2E: **Not implemented; manual verification remains required.**

Manual verification after DNS/build permissions are corrected:

1. Sign in and open an existing trip.
2. Set a total budget and category allocations.
3. Record a same-currency expense and verify planned, spent, remaining, and category values.
4. Record an expense in another currency; confirm the original amount remains visible and summary displays rate source/freshness or an explicit unavailable state.
5. Test equal splitting across three travellers and custom amounts that reconcile exactly.
6. Attempt a mismatched custom split and confirm the API rejects it.
7. Edit and delete an expense, then reload the trip.
8. Use a second account and confirm it cannot read or mutate the first account’s budget or expenses.

MP-07 was not started.
