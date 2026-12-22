# MP-14 setup and verification

No new dependency is required. Use the existing commands:

```text
npm install
npm --prefix backend install
npm --prefix frontend install
npm --prefix backend test
npm run lint
npm run build
```

The Passport and Memory pages require the existing authenticated session and MongoDB connection. They are unavailable honestly with a `503 DATABASE_UNAVAILABLE` response when MongoDB is not connected.

The current Windows/OneDrive environment fails Next.js dev/build worker startup with `spawn EPERM`. This is documented as an environment/runtime blocker; no security protection was disabled and no `.env` or credential was changed.
