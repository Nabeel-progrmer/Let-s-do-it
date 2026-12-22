# Destination data security

- Public discovery validates and bounds page size and comparison ids.
- Search and discovery are rate limited; external provider credentials are server-only by design.
- Saved destination writes require the existing authenticated session and CSRF header.
- Saved records are scoped by `req.auth.user._id` and use a compound unique index to prevent duplicates.
- No current-location tracking or personal location storage is implemented.
- External image URLs are not rendered by the current catalog, avoiding arbitrary hotlinking and SSRF concerns.
- Provider failures should be isolated in the service layer and must not be represented as live or verified facts.
- No advertisements, ad SDKs, or advertising tracking were added.
