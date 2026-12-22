# AI provider security

- Provider identifiers are allowlisted server-side; endpoints and credentials cannot be supplied by users.
- OpenAI-compatible endpoints are fixed constants. Remote Ollama URLs are validated for protocol, credentials, loopback, private ranges, link-local, and metadata addresses.
- Keys stay in backend environment variables and are never returned by status, conversation, usage, or frontend APIs.
- Authorization headers and full provider payloads are not logged.
- Requests have a bounded timeout and output-token limit; adapter errors are normalized without provider payloads.
- Provider fallback is not automatic, preventing unexpected data transfer or paid-provider activation.
- Usage records contain no message content, prompts, keys, or retrieved personal context.
- Existing authentication, CSRF, ownership checks, rate limits, context limits, and prompt-injection defenses remain active.
- Adapters do not expose database, filesystem, shell, arbitrary HTTP, or write-capable travel tools.
- Partial streaming is not enabled; the existing atomic non-streaming path avoids duplicate/incomplete message persistence.
