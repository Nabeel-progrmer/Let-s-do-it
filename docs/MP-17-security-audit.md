# MP-17 security audit

| Finding | Severity | Evidence | Fix/status |
|---|---|---|---|
| Service worker cached arbitrary same-origin GET/navigation responses | High | Previous `sw.js` cached all same-origin GETs | Fixed with public allowlists and private/API exclusions; browser verification pending |
| Service worker deleted every non-current origin cache | Medium | Previous activation filtered only current cache names | Fixed to delete only `lets-do-it-*` caches |
| Private IndexedDB records had no account boundary | High | v1 records used only global `key` | Fixed with accountId, account-aware access, and v1 quarantine |
| Logout left private offline records available | High | Previous logout only called API logout | Fixed to clear current-account private records on logout |
| API failures lacked correlation and timeout behavior | Medium | Previous wrapper threw generic errors | Fixed with request IDs, timeout, status/code propagation |
| Backend error logging included original URL | Medium | Previous error handler logged `originalUrl` | Fixed to log bounded path only |
| Payment adapter/webhooks are not configured | High if falsely enabled | Billing controller returns explicit disabled/unavailable states | Safe mode retained; no fake payment success |

No external penetration test was performed. No tokens, cookies, passwords, payment secrets or environment values were added to this report. IndexedDB remains browser-profile storage and is not claimed to be encrypted.

The final integration pass also added explicit account-authorized private offline pack controls. It did not add background synchronization or broaden service-worker caching.
