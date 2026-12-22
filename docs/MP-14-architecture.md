# MP-14 architecture

MP-14 extends the existing Express/Mongoose modular monolith.

## Models

- `TravelPassport`: one private passport settings document per user, indexed uniquely by user.
- `VisitedDestination`: explicit user-confirmed visit records with catalog identity, dates, notes, stamp style and optional coordinates. Indexed by owner/date and owner/country/date.
- `TravelAchievement`: durable unlocked achievements with a unique owner/key index to prevent duplicates.
- `TravelMemory`: user-owned, categorized memory records with provenance, confidence, relevance, version, active state and optional owned trip/conversation references.
- `TravelMemorySetting`: one per-user enabled/disabled preference.

## API

Passport routes are authenticated and CSRF-protected for writes: `/api/passport`, `/api/passport/visits`, `/api/passport/stamps`, `/api/passport/achievements`, `/api/passport/timeline`.

Memory routes are authenticated and CSRF-protected for writes: `/api/memories`, `/api/memories/:id`, `/api/memories/settings` and clear-all `DELETE /api/memories`.

Every read/write filters by `req.auth.user._id`. Trip and conversation references are verified against the same owner before attaching them to a memory. The AI context layer performs an ObjectId-safe, bounded lookup of active relevant memories only.
