# Travel safety architecture

The safety domain is exposed under `/api/safety`. Public read-only catalog routes provide country selection and verified emergency entries; authenticated profile, contact, and SOS-preparation routes require the existing cookie authentication and CSRF protections. MongoDB stores only owner-scoped trusted contacts, saved country cards, and synchronization metadata in `SafetyProfile`.

Provider adapters are intentionally absent until a verified source and licensing decision are configured. The controller returns `available`, `status`, `coverage`, source metadata, and unavailable reasons so consumers cannot mistake an empty response for live coverage. Nearby location permission is one-shot and no coordinates are persisted. SOS is a preparation workflow with selected owner-scoped contacts and a manual device fallback, never an automatic dispatcher. The existing AI context engine exposes only read-only safety catalog and alert tools.
