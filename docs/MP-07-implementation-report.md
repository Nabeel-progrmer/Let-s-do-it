# MP-07 — AI Companion Core implementation report

Date: 2026-12-17  
Status: **Implemented and tested for persistence, context boundaries, disabled-provider behavior, and security boundaries. Live provider integration is blocked/unverified because no approved provider credentials are configured.**

## 1. Audit and implementation summary

MP-01 through MP-06 reports and relevant authentication, destination, Travel DNA, trip, budget, expense, and frontend code were inspected. MP-07 adds a dedicated authenticated Companion page and a lightweight backend orchestration layer without changing existing trip, budget, expense, destination, or authentication behavior.

No MP-08 work was started.

## 2. Files added or modified

Backend:

- `src/models/Conversation.js` and `src/models/ConversationMessage.js`.
- `src/services/aiProvider.js` — explicit OpenAI-compatible adapter contract.
- `src/services/aiTools.js` — registered read-only context tools and personalization-aware context builder.
- `src/controllers/conversationController.js` and `src/routes/conversations.js`.
- `src/config/env.js` — backend-only provider configuration fields.
- `scripts/verify-ai-integration.js` — safe temporary persistence/disabled-state probe.
- `test/ai.test.js` — disabled provider, tool registration, and Travel DNA opt-out tests.
- `package.json` — checks and AI integration verification command.

Frontend:

- `src/components/AiCompanion.js` — responsive conversation history/chat interface.
- `src/app/companion/page.js` — authenticated Companion route.
- `src/components/Header.js` and `src/components/AccountShell.js` — Companion navigation.

Documentation:

- `docs/architecture/ai-companion-architecture.md`
- `docs/development/ai-companion-setup.md`
- `docs/security/ai-companion-security.md`

## 3. Database models and APIs

Conversation APIs:

- `POST /api/ai/conversations`
- `GET /api/ai/conversations?page=&limit=`
- `GET /api/ai/conversations/:id?page=&limit=`
- `PATCH /api/ai/conversations/:id`
- `DELETE /api/ai/conversations/:id`
- `POST /api/ai/conversations/:id/messages`

`Conversation` is owner-scoped with title, message count, last-message timestamp, timestamps, and `{ owner, updatedAt }` index. `ConversationMessage` is owner/conversation-scoped with user-visible role/content, bounded metadata, timestamps, and `{ conversation, createdAt }` index.

## 4. Context engine and tools

Registered read-only tools:

- `search_destinations` — curated destination search.
- `get_destination` — curated destination lookup.
- `list_my_trips` — authenticated user’s trips, itinerary, dates, and budget.
- `get_my_trip` — one owned trip by validated ID.
- `get_trip_expenses` — limited expense context for an owned trip.
- `get_saved_destinations` — authenticated user’s saved destinations.

Context is selected from the question and capped before provider submission. Travel DNA is included only when personalization is enabled. Budget/expense context is retrieved only for budget/spending questions. No arbitrary model tool invocation is accepted, and no write tool exists.

The provider prompt explicitly treats retrieved text as untrusted data, rejects fabricated current claims, and prohibits data changes. Assistant responses are validated before persistence.

## 5. Provider status

AI is disabled unless `AI_PROVIDER=openai` and a backend-only `AI_API_KEY`/`OPENAI_API_KEY` exist. The adapter uses a bounded 20-second timeout, server-side model/base URL configuration, handles authentication failures, rate limits, provider errors, malformed responses, and empty output.

No provider key was exposed, created, or used. No real provider request is claimed. With no provider configured, the API persists the user message and returns `AI_UNAVAILABLE`; the frontend displays an explicit configuration message and does not generate fallback AI text.

## 6. Verification evidence

Passed:

- `npm --prefix backend run check` — all application, AI, probe, and test files pass syntax checks.
- `npm --prefix backend test` — 17 tests passed, including existing MP-01–MP-06 regressions, AI-disabled behavior, unregistered tool rejection, and Travel DNA opt-out isolation.
- `npm --prefix frontend run lint` — no warnings or errors.
- `npm --prefix backend run verify:ai-integration` — real MongoDB conversation creation, user-message persistence after disabled AI response, conversation retrieval, and cleanup passed.

The AI integration probe produced `AI_UNAVAILABLE` with HTTP 503 and confirmed one persisted user message; no assistant message was fabricated.

## 7. Existing blockers

Normal Atlas startup remains blocked by the known Windows local DNS resolver:

```text
querySrv ECONNREFUSED _mongodb._tcp.cluster0.pm027p2.mongodb.net
```

Real MongoDB operations pass with the documented process-local diagnostic override. No public DNS resolver was added to production and no credentials were changed. See `docs/MP-04.1-database-recovery-report.md`.

The Next production build was attempted after MP-07 changes and still fails at Next’s `jest-worker` child process with `Error: spawn EPERM` / `errno -4048`. Frontend lint passes; production build success is not claimed. This remains an environmental permission/endpoint-security blocker.

## 8. MP-01 through MP-06 regression status

Existing authentication/session/CSRF, Google OAuth paths, Travel DNA, destination discovery/detail/comparison, saved destinations, trip CRUD/ownership, budget/expense calculations, and MongoDB probes were preserved. The 17 backend tests include the prior regression suite. No advertisements, payment processing, financial transfers, or unrelated redesign were introduced.

## 9. Remaining issues and manual verification

- Live provider response: **Blocked by missing approved provider credentials; not claimed.**
- Normal MongoDB startup: **Blocked by Windows DNS configuration; major external blocker.**
- Next production build: **Blocked by Windows `spawn EPERM`; major environment blocker.**
- Browser E2E: **Not implemented; manual verification remains required.**

Manual verification after configuring an approved provider:

1. Sign in and open **Companion** from the header/account navigation.
2. Create a conversation and send a travel question.
3. Confirm relevant owned trip/budget/destination context is used, while unrelated account data is not exposed.
4. Disable Travel DNA personalization and confirm preference context is omitted.
5. Rename, reload, paginate, and delete conversations.
6. Remove/invalidly configure the provider and confirm honest unavailable/error behavior with user-message history retained.
7. Attempt another account’s conversation ID and confirm a not-found response.

MP-08 was not started.
