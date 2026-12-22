# Multi-provider AI architecture

MP-08 extends MP-07 with a central registry and orchestrator while preserving the conversation API and context tools.

`providerRegistry.js` is the only configuration/allowlist boundary. `providerAdapters.js` isolates wire formats: OpenAI, Groq, OpenRouter, and remote Ollama use the OpenAI-compatible chat format; Gemini uses its `generateContent` format. `aiOrchestrator.js` selects the explicitly configured provider, calls the adapter, normalizes success/errors, and records non-content usage metadata.

The existing conversation controller persists user messages first, builds bounded travel context through MP-07 read-only tools, calls the orchestrator, and persists an assistant message only after a validated provider response. No provider fallback is automatic, and no write-capable tool exists.

`AiUsage` stores user/conversation, provider/model, success/error, available token counts, duration, and error category. Missing token usage remains absent rather than zero.
