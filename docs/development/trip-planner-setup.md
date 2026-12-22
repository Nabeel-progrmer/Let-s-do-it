# Trip planner setup

MP-05 uses the existing backend environment. No new environment variable is required.

1. Configure `backend/MONGODB_URI`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET` as already required by the project.
2. Start the backend with `npm --prefix backend run dev`.
3. Start the frontend with `npm --prefix frontend run dev`.
4. Sign in and open `/trips` or use the **Trips** link in the account shell.

Trips require an authenticated account and a working MongoDB connection. Guests can continue browsing `/explore`; they do not receive a falsely persistent trip. The create flow accepts one or more existing destination records, then creates one day per selected date. Activities may be manually entered when destination data does not contain the desired place.

For the Atlas DNS issue, run `npm --prefix backend run diagnose:mongodb-dns` and follow `docs/MP-04.1-database-recovery-report.md`. Do not hardcode a public DNS server into application code. The official Atlas standard URI, if needed, belongs in the existing `MONGODB_URI` variable.

Manual checks: create a trip with two destinations, add a day and an unscheduled activity, move it to another day, save, reload the route, duplicate it, and delete the duplicate. Confirm an account cannot open another account's trip.
