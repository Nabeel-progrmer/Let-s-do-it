# MP-17 final launch checklist

## Passed

- [x] Frontend lint with no warnings.
- [x] Backend syntax/check.
- [x] 29 backend tests.
- [x] Backend health endpoint returns 200 with request ID.
- [x] MongoDB SRV fallback diagnostics documented.
- [x] Service-worker private/API cache boundaries implemented.
- [x] Private offline account isolation implemented.
- [x] Payment-disabled behavior preserved.
- [x] Persistent global agent uses the existing conversation API.
- [x] Premium campaign has explicit price, interval, eligibility, end date and renewal disclosure.
- [x] Arcade contains exactly Signal Snake, Compass Merge, Pocket Dungeon and Route Master.
- [x] Removed-game references and routes were cleaned from frontend source and service-worker navigation allowlists.
- [x] Pocket Dungeon uses handcrafted rooms with avoidable traps.
- [x] Route Master uses deterministic handcrafted solvable layouts.
- [x] Light, dark and system theme modes are implemented with persistence.
- [x] Terms & Conditions and Privacy Policy contain product-accurate content.
- [x] Trip Readiness reflects actual trip and offline data.
- [x] Private offline itinerary/passport/memory selection is visible and account-scoped.
- [x] Theme logic direct assertions pass.
- [x] AI API errors distinguish unavailable network, authentication, CSRF, disabled provider, timeout and rate-limit states.
- [x] AI drafts are preserved after failed sends and duplicate submissions are blocked.
- [x] Global Agent and full Companion use the authenticated conversation API without mock responses.
- [x] Branded `/icon.svg` loader is reusable, reduced-motion aware and integrated into account/Companion/Agent loading states.
- [x] Google Login UI is temporarily removed without changing email/password authentication.
- [x] Direct Google OAuth initiation and callback return `GOOGLE_LOGIN_DISABLED`.
- [x] Groq minimal live provider request and authenticated conversation integration probe passed.
- [x] Theme control supports Light, Dark and System modes, including legacy-value normalization.
- [x] Shared card/sand surfaces use the active semantic foreground token in both themes.

## Blocked or not verified

- [ ] Next.js production build succeeds — blocked by Windows `spawn EPERM` before compilation.
- [ ] Next.js dev server and frontend route smoke tests — same blocker.
- [ ] Browser PWA install/update/offline simulation.
- [ ] Browser accessibility and responsive verification.
- [ ] Real Core Web Vitals and production bundle measurements.
- [ ] Live private CRUD ownership test against a safe test account.
- [ ] External AI/email/payment/OAuth provider verification.
- [ ] Browser verification of theme, agent, legal pages, pricing and arcade gameplay.
- [ ] Browser contrast inspection and measured WCAG ratios for representative routes.
- [ ] Live configured-provider response and end-to-end authenticated browser messaging.
- [ ] Gemini live response after resolving the current provider timeout/model availability.
- [ ] OpenRouter live response after resolving free-model rate limiting.

## Launch status

Do not mark the product production-ready until the blocked build/dev runtime is reproduced in a non-restricted workspace or fixed at the environment/process level, then browser and end-to-end security verification are completed.

Support contact: feedbackletsdoit@gmail.com
