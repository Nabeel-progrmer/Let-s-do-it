# MP-16 security and privacy

- The service worker skips `/api/` and does not cache cookies, access tokens, payment data, or authenticated responses.
- Offline data is written only after a user action and can be removed item-by-item or cleared in one action.
- IndexedDB is not automatically encrypted. Anyone with access to the browser profile/device may be able to inspect it; shared-device users should clear downloads and sign out.
- The Passport map uses server-authorized confirmed visits only. It does not request or track location.
- Games are local-only and have no remote leaderboard or tracking request.
- Server-side authorization remains authoritative whenever a private pack is fetched or synchronized.
