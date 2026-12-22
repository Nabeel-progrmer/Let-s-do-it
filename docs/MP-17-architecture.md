# MP-17 architecture and runtime boundaries

The frontend remains Next.js App Router and the backend remains Express/Mongoose. The service worker now has three strict boundaries:

1. Public navigation allowlist: `/`, `/offline`, `/arcade`, and the four arcade routes.
2. Public asset allowlist: Next static assets and known brand/wallpaper assets without query strings.
3. Everything else is network-only. This includes API routes, authenticated pages, RSC/data URLs, query-string responses, cookies and authorization-bearing requests.

Cache ownership uses the `lets-do-it-` prefix. Activation deletes only obsolete caches with that prefix and never touches unrelated origin caches. Runtime cache entries are capped at 40.

IndexedDB v2 uses records with `accountId` for private packs. Public packs have no account ID. Reads expose public content plus the current account only. On schema migration, old records are removed because v1 did not retain enough information to prove ownership. The server remains authoritative for every private download.

API requests carry a non-secret request ID and have a bounded timeout. Backend responses include that ID and backend logs use only the path, never query strings or credentials.
