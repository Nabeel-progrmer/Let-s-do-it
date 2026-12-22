# MP-15 setup

The monetization foundation requires no new dependency and works with payments disabled. Existing commands remain:

```text
npm --prefix backend test
npm run lint
npm run check
npm run build
```

Optional future payment activation must provide a reviewed provider adapter, credentials and webhook signing secret. Until then, leave `PAYMENTS_ENABLED` unset or false. Do not treat plan visibility as payment activation.

Admin access requires a controlled database-side `User.accountRole=admin` assignment; public registration never grants it.
