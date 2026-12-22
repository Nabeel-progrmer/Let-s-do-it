# MP-05 — Smart Trip Planner implementation report

Date: 2026-12-17  
Status: **Implemented; production frontend build remains environment-blocked by Windows process-spawn permissions, and normal Atlas startup remains DNS-blocked.**

## 1. Implementation summary

MP-05 adds authenticated trip creation, multi-destination planning, embedded day/activity editing, trip list/detail views, duplication, deletion, dashboard integration, deterministic planning reminders, and MongoDB persistence. Existing authentication, Travel DNA, destination discovery, saved destinations, security middleware, and guest destination browsing remain in place. No MP-06 work, advertisements, payment processing, or AI API was introduced.

## 2. Repository audit

The MP-01 through MP-04.1 reports were reviewed. The project uses a Next.js 14.2.35 App Router frontend, an Express backend, Mongoose models, cookie-based access/refresh sessions, CSRF protection, a curated destination provider, and embedded Travel DNA on `User`. There was no existing trip model, route, API, or planner UI, so MP-05 extends the existing systems without creating duplicate destination or authentication services.

The MP-04.1 DNS diagnostic was also rerun. Node v24.18.0 still uses `127.0.0.1` by default and the normal backend still logs `querySrv ECONNREFUSED`. Node SRV resolution and MongoDB ping succeed with a process-local `1.1.1.1` override. No public resolver was hardcoded into production code.

## 3. Files added or modified

Backend:

- `src/models/Trip.js` — owned trip schema and indexes.
- `src/utils/tripValidation.js` — date, traveller, destination, itinerary, activity, time, and coordinate validation.
- `src/controllers/tripController.js` — owned CRUD and duplication.
- `src/routes/trips.js` and `src/routes/index.js` — authenticated API routes.
- `scripts/verify-trip-integration.js` — safe temporary end-to-end database/API probe.
- `test/trip.test.js` — trip validation regression tests.
- `package.json` — checks, integration probe, and in-process test isolation.

Frontend:

- `src/components/TripPlanner.js` — multi-step creation and day/activity editor.
- `src/app/trips/page.js` — authenticated My Trips list/search.
- `src/app/trips/new/page.js` — authenticated creation route.
- `src/app/trips/[id]/page.js` — authenticated editor route.
- `src/components/AccountShell.js` — Trips navigation.
- `src/app/dashboard/page.js` — trip count, next trip, and planner links.

Documentation:

- `docs/architecture/trip-planner-architecture.md`
- `docs/development/trip-planner-setup.md`
- `docs/security/trip-planner-security.md`

## 4. Data model and persistence

`Trip` contains `owner`, title, description, origin, selected destination IDs, UTC start/end dates, traveller count, preferences, personalization opt-in, status, timestamps, and embedded itinerary days. Days contain day number/date/title/destination ID/notes and embedded activities. Activities contain user-entered title, description, destination/place/address, optional coordinates, times, category, notes, duration, and order.

Indexes: `{ owner: 1, updatedAt: -1 }` and `{ owner: 1, startDate: 1 }`. Destination IDs reference the existing curated provider; destination documents are not duplicated into trips.

The API validates all writes and returns a real 503 when the database is not connected. It never returns fake success or silently discards a failed save.

## 5. API and authorization

- `GET /api/trips` — list the authenticated owner’s trips; supports `search`.
- `POST /api/trips` — create; authentication and CSRF required.
- `GET /api/trips/:id` — retrieve an owned trip.
- `PUT /api/trips/:id` — safely replace editable trip fields; authentication and CSRF required.
- `POST /api/trips/:id/duplicate` — duplicate an owned trip; authentication and CSRF required.
- `DELETE /api/trips/:id` — delete an owned trip; authentication and CSRF required.

Every query scopes by both trip ID and authenticated owner. Cross-user access returns the same not-found response used for an absent trip.

## 6. Frontend and itinerary functionality

Routes are `/trips`, `/trips/new`, and `/trips/:id`. Creation is a three-step flow for details, destinations, and review. The editor supports adding days, adding/editing/removing activities, editing day titles/notes, keyboard-accessible earlier/later controls, moving activities between days, manual places, and optional destination selection.

Activities without times remain unscheduled. The UI does not invent time, duration, travel time, proximity, or attraction data. Existing destination search/catalog records are reused.

The dashboard shows total trips, the next upcoming trip, planning status, and quick access to create/manage plans.

## 7. Deterministic planning assistance

The planner keeps the user in control and does not call an AI provider or modify data automatically. The editor contains deterministic reminder logic for empty days, incomplete scheduling, overlapping entered times, activities missing title/place/destination, and days outside the trip range. Travel DNA remains optional and is sent only as an explicit personalization preference.

## 8. Test evidence

Passed:

- `npm --prefix backend run check` — syntax checks for application, trip code, diagnostic, integration probe, and tests.
- `npm --prefix backend test` — 10 tests passed: existing auth/Travel DNA/destination regressions plus trip validation for multiple destinations, dates/counts, unscheduled activities, and destination ownership of activity references.
- `npm --prefix frontend run lint` — no warnings or errors.
- `npm --prefix backend run verify:trip-integration` — passed with MongoDB connected through a process-local DNS override. The probe performed API create, read, update, duplicate, delete, persistence, and cross-user ownership checks, then deleted all temporary records.

The test command now uses Node’s `--test-isolation=none`. The previous `spawn EPERM` came from Node’s default per-file child-process isolation. Running the same tests in-process resolves it without disabling tests; all 10 tests pass.

The frontend production build was attempted after removing only the malformed generated `frontend/.next` artifact. It now reaches Next compilation but fails when Next’s `jest-worker` attempts `ChildProcess.spawn`, with `Error: spawn EPERM`. This is an environment permission/endpoint-security restriction, not a source compilation error. The normal build must be rerun from a shell where child-process creation is allowed.

## 9. MongoDB/DNS status

Normal backend startup remains blocked by the previously documented local resolver:

```text
[database] connection failed: querySrv ECONNREFUSED _mongodb._tcp.cluster0.pm027p2.mongodb.net
API listening on http://localhost:4000
```

The backend does not hardcode DNS, Atlas shard hosts, credentials, or a second URI configuration. The safe diagnostic remains `npm --prefix backend run diagnose:mongodb-dns`. Windows DNS/VPN/security-agent recovery instructions and official Atlas standard URI retrieval are in `docs/MP-04.1-database-recovery-report.md`.

With a process-local diagnostic override, real MongoDB connection/ping and the MP-05 API persistence probe passed. Normal live integration is therefore classified as **implemented but blocked by external DNS configuration**, not as fully verified through ordinary startup.

## 10. Regression and manual verification

Existing destination, Travel DNA, authentication, CSRF, rate-limit, and saved-destination code paths were preserved. Existing backend regression tests pass. Google OAuth remains externally dependent on its existing credentials and was not altered.

Manual verification after DNS and build permissions are corrected:

1. Sign in and open **Trips** from the account shell.
2. Create a trip with two destinations and a date range.
3. Add a day/activity, leave one activity unscheduled, set another activity’s times, reorder and move activities, then save.
4. Reload the trip and confirm the data persists.
5. Duplicate and delete the copy.
6. Repeat with a second account and confirm the first account’s trip returns not found.
7. Confirm guest users can still browse `/explore` but cannot permanently save trips.

## 11. Remaining issues and classification

- MongoDB normal startup: **Blocked by local Windows DNS resolver configuration; severity major for live persistence.**
- Next production build: **Blocked by environment `spawn EPERM`; severity major for release verification.**
- Browser-level E2E: **Not implemented; manual verification remains required after the two environment blockers are resolved.**
- Google OAuth/email delivery: **Existing external configuration dependency; unchanged by MP-05.**

No critical application security or ownership issue remains in the implemented trip flow. MP-06 was not started.
