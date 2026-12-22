# MP-16 setup

Run the existing project commands from the repository root:

```bash
npm install
npm --prefix frontend install
npm --prefix backend install
npm run dev
```

The PWA service worker is served from `/sw.js` by Next. Install prompts require HTTPS or localhost and a browser that supports PWA installation. iOS users can use Share → Add to Home Screen; Android and desktop Chromium browsers may show the user-controlled Install app prompt.

The backend still uses the existing environment files and MongoDB DNS fallback. No new paid provider or secret is required for the offline shell and arcade.
