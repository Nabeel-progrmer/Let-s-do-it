# MP-08 — Multi-Provider AI Infrastructure implementation report

Date: 2026-12-17  
Status: **Implemented and tested for registry, disabled behavior, orchestration boundaries, persistence, and security controls. Live provider integration is implemented but unverified because credentials are absent.**

## 1. Executive summary

MP-08 replaces MP-07’s direct single-adapter path with a lightweight provider registry, isolated adapters, central orchestration, normalized errors, and usage tracking. Supported providers are OpenAI, Groq, Google Gemini, OpenRouter, and explicitly configured remote Ollama-compatible endpoints. The Companion UI and existing conversation/message APIs are preserved.

AI remains disabled by default. No paid provider was activated and no API key was changed or exposed.

## 2. Files added or modified

Added:

- `backend/src/models/AiUsage.js`
- `backend/src/services/providerRegistry.js`
- `backend/src/services/providerAdapters.js`
- `backend/src/services/aiOrchestrator.js`
- `backend/scripts/verify-ai-integration.js` updated for the registry disabled state
- `backend/test/ai.test.js` expanded with registry tests
- `docs/architecture/multi-provider-ai-architecture.md`
- `docs/development/ai-provider-setup.md`
- `docs/security/ai-provider-security.md`

Modified:

- `backend/src/config/env.js` — provider-specific server configuration.
- `backend/src/services/aiProvider.js` — compatibility wrapper over the orchestrator.
- `backend/src/controllers/conversationController.js` — orchestrator integration and provider metadata.
- `backend/src/routes/conversations.js` — authenticated provider status endpoint.
- `backend/.env.example` — documented empty provider settings only.
- `backend/package.json` — checks and existing test/probe commands.

## 3. Supported adapters and routing

- OpenAI — fixed `https://api.openai.com/v1` OpenAI-compatible endpoint.
- Groq — fixed `https://api.groq.com/openai/v1` endpoint.
- OpenRouter — fixed `https://openrouter.ai/api/v1` endpoint.
- Gemini — isolated Google `generateContent` request/response format.
- Ollama-compatible remote endpoint — only an explicitly configured non-loopback/non-private endpoint; no local model hosting.

The registry rejects unsupported provider identifiers, missing credentials/models, disabled AI, private remote endpoints, and arbitrary user-supplied URLs. There is no silent fallback. A requested provider must be configured and is recorded in usage metadata.

## 4. Configuration and API

Provider configuration is backend-only through `AI_ENABLED`, `AI_PROVIDER`, provider keys/models, request timeout, and max output tokens. The full setup is documented in `docs/development/ai-provider-setup.md`.

Existing conversation endpoints remain unchanged. `GET /api/ai/conversations/status` is an authenticated safe diagnostic that exposes enabled state, configured provider names, and approved model—not credentials.

The orchestrator normalizes authentication, rate-limit, timeout, network, malformed-response, disabled, unsupported, and unavailable-provider errors. Non-streaming response handling remains atomic; streaming was intentionally not enabled because the existing architecture has no streaming transport and atomic persistence is safer for this milestone.

## 5. Usage tracking

`AiUsage` records provider, model, success/error status, available input/output tokens, duration, timestamp, user, and conversation. Token fields remain absent when a provider does not return usage; no token or cost values are invented. Message metadata contains provider/model/usage only and never API secrets or hidden reasoning.

## 6. MP-07 integration and security

The existing context engine and registered read-only tools are reused. Travel DNA remains excluded when personalization is disabled. Conversation ownership, CSRF, rate limiting, prompt-injection system instructions, context size limits, and no-write tool policy remain active.

No provider can access arbitrary databases, files, shell commands, or unrestricted HTTP. AI never automatically modifies trips, budgets, expenses, or destinations.

## 7. Test evidence

Passed:

- `npm --prefix backend run check` — all source, adapter, orchestration, probe, and test files pass syntax checks.
- `npm --prefix backend test` — 18 tests passed, including MP-01–MP-07 regressions, AI disabled behavior, provider allowlisting, unregistered tools, personalization opt-out, and financial/trip calculations.
- `npm --prefix frontend run lint` — no warnings or errors.
- `npm --prefix backend run verify:ai-integration` — real MongoDB conversation creation/retrieval and user-message persistence passed while disabled AI returned HTTP 503 `AI_DISABLED`; temporary data was removed.

No provider test used real credentials. Adapter live success, timeout, rate-limit, malformed-response, and token-usage paths are implemented but remain unverified against provider servers; automated tests cover registry and disabled/security behavior without requiring credentials.

## 8. Existing environment blockers

Normal MongoDB Atlas startup remains blocked by the known Windows DNS resolver:

```text
querySrv ECONNREFUSED _mongodb._tcp.cluster0.pm027p2.mongodb.net
```

Real MongoDB operations pass through the documented process-local DNS diagnostic override. Production code does not hardcode a public resolver, alter credentials, or expose secrets.

The Next production build was attempted after MP-08 changes and still fails before compilation when Next’s `jest-worker` calls `ChildProcess.spawn`, returning `Error: spawn EPERM` (`errno -4048`). Frontend lint and backend checks pass; production build success is not claimed.

## 9. MP-01 through MP-07 regression status

Authentication/session/CSRF, Google OAuth paths, Travel DNA and opt-out, destination intelligence, saved destinations, trip planner CRUD/ownership, budget/expense calculations, and MP-07 conversation persistence/context tools were preserved. The 18-test backend suite passes. No maps, weather, geolocation intelligence, live destination intelligence, ads, payments, local LLMs, or MP-09 work was introduced.

## 10. Remaining issues and manual verification

- Live provider integrations: **Implemented but external integration unverified; approved credentials and network are required.**
- Normal MongoDB startup: **Blocked by Windows DNS configuration; major external blocker.**
- Next production build: **Blocked by Windows `spawn EPERM`; major environment blocker.**
- Streaming: **Not implemented; atomic non-streaming path retained intentionally.**

Manual verification with a deliberately approved provider configuration:

1. Set `AI_ENABLED=true`, one supported `AI_PROVIDER`, its backend-only key/model, and restart the backend.
2. Check authenticated `GET /api/ai/conversations/status`; confirm no key appears.
3. Open `/companion`, send a question, and confirm assistant metadata identifies the configured provider/model.
4. Test provider timeout, invalid key, and rate-limit behavior; confirm no fabricated assistant message is persisted.
5. Test an unsupported provider and arbitrary Ollama endpoint; confirm rejection.
6. Verify Travel DNA opt-out and cross-user conversation isolation.

MP-09 was not started.
