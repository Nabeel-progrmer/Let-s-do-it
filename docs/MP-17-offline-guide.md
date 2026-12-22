# MP-17 offline guide

Open `/offline` while connected and explicitly choose public guides, phrase packs and safety information. Signed-in users can also save itineraries, a passport snapshot or selected memories from the Private offline selections section. Each private request is authorized by the server before it is written to account-scoped IndexedDB.

The service worker caches only approved public shell/assets and never caches API, authenticated HTML, RSC data or query-string responses. Logout removes the current account's private records while preserving public packs. Account switching cannot list another account's private records. IndexedDB is not automatically encrypted and remains a browser-profile privacy boundary.

Offline does not provide cloud AI, live weather, live routing, real-time alerts, online exchange-rate updates, payments or remote synchronization. The interface should show saved timestamps and unavailable states rather than imply freshness.
