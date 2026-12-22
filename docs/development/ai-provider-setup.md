# AI provider setup

AI is disabled unless `AI_ENABLED=true` and `AI_PROVIDER` names one configured provider. Provider keys remain backend-only.

```text
AI_ENABLED=false
AI_PROVIDER=openai|groq|gemini|openrouter|ollama
AI_API_KEY=
AI_MODEL=
AI_BASE_URL=
AI_REQUEST_TIMEOUT_MS=20000
AI_MAX_OUTPUT_TOKENS=900

OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
GROQ_API_KEY=
GROQ_MODEL=qwen/qwen3.8-27b
GEMINI_API_KEY=
GEMINI_MODEL=gemini-flash-latest
OPENROUTER_API_KEY=
OPENROUTER_MODEL=prime-intellect/intellect-4:free
OLLAMA_BASE_URL=
OLLAMA_MODEL=
```

OpenAI, Groq, and OpenRouter use fixed server-side HTTPS endpoints. Ollama requires an explicitly configured remote endpoint and model; private and metadata hosts are rejected to prevent SSRF. No silent fallback exists, and no paid model is selected automatically.

The safe status endpoint is authenticated at `GET /api/ai/conversations/status` and returns enabled/configured provider names and approved model only, never keys or headers. The current validated primary is Groq. Gemini timed out within the configured request window, and OpenRouter returned a rate-limit response from its free model; neither is claimed as live-successful.
