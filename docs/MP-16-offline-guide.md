# Offline guide

Open `/offline` while connected, select only the destination guides and packs you want, and verify they appear under “Your offline shelf.” They survive a normal reload in the same browser profile. The service worker provides the shell and navigation fallback; it does not make cloud AI, live weather, live maps, translations, payments, or synchronization work without internet.

The offline settings page explains the browser-storage limitation and provides clear-all controls. A stale or missing server response must be treated as unavailable; the client does not claim a successful sync without a response.
