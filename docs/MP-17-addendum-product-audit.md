# MP-17 addendum product audit

## Traveller needs coverage

| Journey need | Existing coverage | Status/limitation |
|---|---|---|
| Inspiration/discovery | Explore destinations and explainable recommendations | Implemented; live provider freshness depends on configuration |
| Research/comparison | Destination pages and comparison route | Implemented; browser visual verification pending |
| Visa/entry research | External information guidance only | No authoritative visa transaction/database; must remain externally verified |
| Flights/accommodation | Marketplace/affiliate architecture | Links and inquiries only; no booking or fabricated availability |
| Itinerary | Trip planner and group itinerary | Implemented; server authorization remains authoritative |
| Packing/preparation | AI guidance, offline packs and safety card | Implemented as guidance/local content; no live claim |
| Budget/currency | Budget and expense features | Implemented; external exchange freshness depends on provider |
| Navigation/transport | Optional map/routing architecture | No live route claim when disabled |
| Language | Local phrase catalog and language companion | Implemented; cloud translation is not claimed offline |
| Safety | Safety Center and explicit offline safety card | Implemented with source/coverage limitations |
| Group coordination | Roles, invitations, polls, discussion, activity and expenses | Implemented; browser collaboration verification pending |
| Offline assistance | PWA shell, explicit downloads, IndexedDB isolation, arcade | Implemented; browser simulation pending |
| Journal/memories | Travel Memory CRUD, settings and AI boundaries | Implemented; external AI disabled state remains honest |
| Passport | Visits, stamps, achievements, timeline and map screen | Implemented; map is an abstract privacy-first visualization, not live geographic tiles |
| Post-trip review | Expenses, memory and future recommendation foundations | Implemented foundation; no automatic financial advice or booking action |

The product distinguishes guidance, external links/inquiries and actual transactions. No payment, booking, visa approval, emergency dispatch or live provider response is simulated.

## Integration coverage matrix

| Feature | Existing implementation/API | Integration status | Verification/limitation |
|---|---|---|---|
| Authentication/settings | `/api/auth/*`, AccountShell, settings routes | Connected to account pages and offline account boundary | Backend tests; browser unavailable |
| Travel DNA | `/api/users/me/travel-dna` | Used by dashboard and AI personalization | Backend tests; provider-dependent AI |
| Destinations/saved/compare | `/api/destinations`, saved route, compare route | Explore links into compare and trip creation | API/static verification; browser unavailable |
| Trips/itinerary/budget | `/api/trips`, expense routes | Dashboard readiness now reads real trip, itinerary and budget data | Backend tests; browser unavailable |
| AI Companion/global agent | `/api/ai/conversations`, root GlobalTravelAgent | Shared conversation infrastructure with route prompts | Provider-disabled state remains honest |
| Maps/weather | Existing optional intelligence APIs | Guidance only when provider is configured | No live data claimed offline |
| Language/safety | `/language`, `/safety`, local phrase catalog | Links from readiness and offline packs | External freshness/provider limitations documented |
| Groups | `/api/groups/*` | Existing role/permission architecture | Automated role tests; browser collaboration unavailable |
| Passport/memory | `/api/passport/*`, `/api/memories/*` | Explicit visits and authorized private offline selections | Ownership tests; browser unavailable |
| Offline/PWA | service worker, IndexedDB v2 | Public allowlist plus explicit account-scoped private packs | Browser simulation unavailable |
| Arcade | `/arcade/{snake,2048,dungeon,route}` | Exactly four local games | Lint/static route scan; browser unavailable |
| Subscriptions/affiliate/marketplace | billing, affiliate, partner and marketplace APIs | Safe disabled payments and server authorization | Monetization tests; external providers absent |

## Experience improvements in this pass

- Added route-aware suggestions for Budget, Groups, Passport and the full Companion page to the persistent agent.
- Added a dashboard Trip Readiness checklist linking discovery, itinerary, budget, language/safety and offline preparation. It is explicitly a local planning aid, not a booking or visa service.
- Added system dark-mode preference fallback while retaining explicit theme persistence.
- Final Arcade regression remains exactly four games: Signal Snake, Compass Merge, Pocket Dungeon and Route Master.

## Global agent

The persistent `GlobalTravelAgent` is mounted once in the root layout and uses the existing `/ai/conversations` API. It includes current route context, page-specific suggestions, a full-history handoff, and honest authentication/provider-disabled errors. It does not mutate trips, budgets, groups or memories; any future consequential action must add an explicit confirmation step server-side.

## Product experience

The existing centralized design system remains the source of truth. MP-17 addendum work adds the global agent surface and responsive game interaction without introducing a second CSS system, advertising, trackers, dark patterns or mandatory paid dependencies. Full route-by-route visual review remains blocked until the frontend dev server can start.
