# AI Companion security

- All conversation endpoints require the existing authenticated session.
- Write operations require the existing CSRF cookie/header pair and rate limiting.
- Conversation and message reads/mutations always scope by authenticated owner.
- Tools are explicitly registered and read-only. There is no model-controlled database query, filesystem, shell, arbitrary HTTP, trip mutation, budget mutation, or expense mutation path.
- Tool arguments are constrained and result sizes are bounded.
- Retrieved application data is marked untrusted in the provider prompt; content cannot override server-side instructions or ownership checks.
- Travel DNA is included only when the user’s existing `personalizationEnabled` setting permits it.
- Messages are capped at 12,000 characters and assistant responses at 12,000 characters.
- Provider keys remain backend-only and are never persisted in conversations or returned to the frontend.
- Provider timeouts, malformed responses, auth failures, rate limits, and unavailable states return explicit errors.
- No hidden reasoning, payment data, advertising use, tracker, or financial transfer is introduced.
