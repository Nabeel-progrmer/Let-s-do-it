# MP-16 architecture

The PWA shell is served by Next and enhanced by one service worker. Static same-origin resources use cache-first behavior after they have been seen. HTML navigation is network-first and falls back to the cached request or `/offline`. Requests under `/api/` are deliberately excluded so authentication, payment and private API responses are never cached by default.

Structured explicit downloads use `frontend/src/lib/offlineStore.js`, a single IndexedDB database named `lets-do-it-offline` with a `content` object store. Cache Storage is reserved for the app shell and public runtime assets. Account-specific packs are only intended to be written after an explicit user action; the browser profile is the privacy boundary.

The arcade is local-only. Each game owns its small loop and stores best scores in localStorage. No game requires backend availability.
