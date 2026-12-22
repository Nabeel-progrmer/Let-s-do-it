# AI Companion setup

The feature is disabled by default. MongoDB and existing authentication must be configured first.

To explicitly enable the single adapter, configure backend-only environment values:

```text
AI_PROVIDER=openai
AI_API_KEY=<approved provider key>
AI_MODEL=gpt-4o-mini
AI_BASE_URL=https://api.openai.com/v1
```

`OPENAI_API_KEY` and `OPENAI_MODEL` are accepted as compatibility fallbacks. Never put these values in frontend environment variables. No provider request is made when `AI_PROVIDER` is not `openai` or no key is present.

Start the normal services and open `/companion` while signed in. The page supports new conversations, history, rename, deletion, pagination-backed retrieval, sending, and honest retry/error states. When the provider is disabled, conversations and user messages remain available but sending returns `AI_DISABLED` or `PROVIDER_UNAVAILABLE`; no fallback answer is generated. Network, CSRF, timeout and rate-limit failures are shown as retryable states, and the unsent draft remains in the composer.

Verification:

```powershell
npm --prefix backend run check
npm --prefix backend test
npm --prefix backend run verify:ai-integration
npm --prefix frontend run lint
```

`verify:ai-integration` uses temporary MongoDB records and a process-local DNS diagnostic override, verifies conversation creation and user-message persistence while AI is disabled, then cleans up. A configured live provider request must be verified separately and may incur provider cost.
