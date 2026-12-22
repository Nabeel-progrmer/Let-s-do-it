# Let's Do It UI/UX design system

## Foundations

Tailwind remains the primary styling system. All shared custom CSS is centralized in `frontend/src/styles/globals.css`, imported once by the root layout. The design language uses ocean teal for actions, deep navy for high-contrast travel and safety panels, warm sand for the light canvas, and deep navy surfaces for night mode.

Tokens use RGB CSS variables so Tailwind opacity utilities work consistently: `--ink`, `--ocean`, `--sand`, `--coral`, `--surface`, and `--surface-muted`.

## Themes

The Header offers `Light`, `Dark` and `System` modes. The normalized preference is stored in `lets-do-it-theme`; legacy `day`/`night` values are migrated to `light`/`dark`. A pre-hydration script resolves System from `prefers-color-scheme` before rendering, preventing a theme flash, and the Header listens for later system preference changes. Both themes define their own surfaces, text, borders, inputs and semantic feedback colors. Shared card and sand surfaces explicitly use the active `--ink` foreground token so light surfaces do not inherit unreadable white text. `color-scheme` is set for native controls.

## Component standards

- `.button`, `.button-primary`, `.button-secondary`, `.button-small` provide the action hierarchy.
- `.field-label`, `.field-input`, `.checkbox-label` standardize forms and focus states.
- `.surface-card`, `.empty-state`, `.form-error`, `.form-success` standardize output states.
- `.site-header`, `.site-nav`, `.nav-link`, `.menu-toggle` provide responsive navigation.
- Controls have visible keyboard focus rings and touch-friendly minimum heights.

The navigation state intentionally avoids combining an unconditional Tailwind `hidden` utility with a responsive component rule. Mobile visibility is controlled by `.site-nav-open`; desktop visibility is guaranteed by the `768px` media rule. This prevents the navbar regression caused by CSS layer ordering.

## Responsive behavior

The layout is mobile-first. Cards stack by default, then use `sm`, `md` and `lg` grids where content supports them. Navigation becomes a full-width mobile menu below `md`; the menu closes on selection, Escape, or outside pointer interaction. Horizontal tab groups use accessible overflow rather than clipping.

## Accessibility and performance

Focus-visible outlines, semantic labels, `aria-current`, reduced-motion handling, readable line heights and status roles are used throughout. Existing SVG wallpaper assets remain local and lightweight. No new dependencies or heavy animation system was introduced.

## Product integration patterns

Every account dashboard should expose a clear next step and link to the relevant feature rather than duplicating feature logic. The Trip Readiness checklist is the reference pattern for preparation guidance: it uses explicit local state, honest scope language and links to the authoritative feature. The Global Travel Agent is mounted once in the root layout and uses the existing conversation API; page-specific suggestions are prompts, not hidden actions.

## Branded loading states

`BrandLoader` uses the existing `/icon.svg` logo through `next/image`. It is intended for genuine account, conversation and assistant-response loading states; compact use keeps background operations from taking over the page. The animation stops under `prefers-reduced-motion: reduce`, and no progress percentage is shown without a real measured progress source.

## Travel Agent interaction standard

The global launcher is a keyboard-focusable button with an accessible expanded state. It renders one panel, supports close/reopen and keeps conversation continuity in component state. While a message is in flight, submission controls are disabled; failures keep the draft in the input and report the specific safe cause. The full Companion and floating Agent share the same `apiRequest` and authenticated conversation endpoints.
