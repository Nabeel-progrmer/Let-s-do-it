# Group travel setup

Run the existing backend and frontend commands:

```text
npm install
npm --prefix backend install
npm --prefix frontend install
npm run dev
```

Authentication, MongoDB and the existing CSRF cookie must be configured as described in the existing authentication and database setup documents. Group invitation links work without an email provider. The API returns `emailDelivery: not_configured` and creates a manually shareable link; it never claims an email was sent.

Verification commands:

```text
npm --prefix backend test
npm run lint
npm run build
```

The current Windows environment may fail the Next.js build before compilation because of the known `.next` `EINVAL`/`spawn EPERM` limitation. MongoDB Atlas SRV DNS availability is an external prerequisite.
