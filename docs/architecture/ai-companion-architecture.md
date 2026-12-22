# AI Companion architecture

MP-07 uses a small provider-neutral orchestration path inside the existing Express backend.

1. `conversationController` authenticates and owns conversation/message persistence.
2. `aiTools` is the registered, read-only travel tool boundary. It accepts only known tool names and always scopes private queries to the authenticated user.
3. `buildTravelContext` selects bounded context from the question: enabled Travel DNA, owned trips/itineraries/budgets, owned expenses for budget questions, saved destinations, or curated destination search.
4. `aiProvider` is the provider contract/adapter. The first adapter is OpenAI-compatible Chat Completions, enabled only by explicit backend configuration.
5. The response is validated before assistant persistence. Provider failures never become fabricated assistant messages.

`Conversation` and `ConversationMessage` are separate MongoDB collections. Conversation indexes support owner history ordering; message indexes support per-conversation chronological pagination. Only user-visible messages and limited execution metadata are stored; hidden reasoning is never persisted.

The floating Global Travel Agent and full Companion use the same authenticated API client and conversation routes. The client turns transport failures into `NETWORK_UNAVAILABLE` and preserves the draft for retry. Backend provider errors retain safe categories such as `AI_DISABLED`, `PROVIDER_UNAVAILABLE`, `RATE_LIMIT`, `TIMEOUT` and `NETWORK`; no assistant message is persisted unless a provider returns a validated answer.
