# MP-17 addendum implementation report

Implemented:

- Persistent floating Global AI Travel Agent in the root layout.
- Page-aware suggestions for Explore, Trips, Language, Safety, Offline and Arcade.
- Reuse of the existing AI conversation backend, ownership boundaries and provider-disabled behavior.
- Configurable Premium campaign settings: standard USD $5/month, optional USD $2.50/month launch promotion, explicit end date, eligibility and renewal price.
- Payments remain disabled unless both `PAYMENTS_ENABLED=true` and a `PAYMENT_PROVIDER` are configured; the existing controller still refuses unverified checkout.
- Replaced the rejected Skyline Dash and Pocket Explorer with Pocket Dungeon and Route Master. The final Arcade has exactly four games: Signal Snake, Compass Merge, Pocket Dungeon and Route Master.
- Pocket Dungeon has three handcrafted rooms with keys, locked exits, walls, avoidable traps and local level progress.
- Route Master has deterministic handcrafted path puzzles, tile rotation, route validation, move scoring and progression.

Verification:

- `npm run lint`: passed with no warnings.
- `npm --prefix backend run check`: passed.
- `npm --prefix backend test`: 27 passed, 0 failed.
- Production build and browser visual verification remain blocked by the previously documented Windows Next.js `spawn EPERM` before compilation.

Pricing campaign controls:

- `PREMIUM_LAUNCH_PROMO_ENABLED=false` by default.
- `PREMIUM_LAUNCH_PROMO_END_DATE=` is required for an active promotion.
- The promotion expires based on the server date and does not use countdowns or scarcity language.
- End or pause it by setting the flag to false or moving the end date to the past.
