# Runtime recovery report

## Evidence

- `node --version`/`npm --version` should be recorded in the execution environment before a runtime retry; the repository itself does not change them.
- `npm run lint` passes.
- `npm --prefix backend test` passes: 26 tests.
- Direct Tailwind CLI compilation passes.
- `npm run dev` and `npm run build` fail before normal Next.js serving/compilation with Windows `spawn EPERM` from Next's worker pool.
- Earlier `.next` cleanup also encountered the known Windows/OneDrive `EINVAL` readlink issue.
- MongoDB SRV diagnostics: the local resolver was `127.0.0.1` and returned `ECONNREFUSED`; Cloudflare and Google public resolvers resolved the SRV records successfully.

## Conclusion

The database connector now applies a configurable `MONGODB_DNS_SERVERS` resolver list for SRV URIs, defaulting to `1.1.1.1,8.8.8.8`, without logging the URI. The Next.js app code cannot honestly claim live browser or production runtime verification until its worker restriction is removed or resolved. No credentials or security protections were modified.
