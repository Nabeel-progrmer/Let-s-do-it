# Trip planner architecture

MP-05 adds an authenticated trip resource to the existing Express/Mongoose API and Next.js App Router.

## Data model

`Trip.owner` is the authenticated `User` ObjectId. `destinationIds` stores stable IDs from the existing curated destination provider; destination records are not copied into each trip. `itinerary` is an embedded ordered array of days. Each day has a day number, calendar date, optional destination ID/title/notes, and embedded ordered activities. Activities contain only user-entered scheduling, place, category, notes, and optional duration data.

Indexes cover `{ owner, updatedAt }` for dashboard/list ordering and `{ owner, startDate }` for upcoming trips. All mutations query by both trip ID and owner.

## API

- `GET /api/trips` — authenticated list, optional `search`.
- `POST /api/trips` — authenticated + CSRF-protected create.
- `GET /api/trips/:id` — authenticated owned-trip read.
- `PUT /api/trips/:id` — authenticated + CSRF-protected full safe update.
- `POST /api/trips/:id/duplicate` — authenticated + CSRF-protected duplicate.
- `DELETE /api/trips/:id` — authenticated + CSRF-protected delete.

The backend validates dates, traveller count, selected destination IDs, day range, time format, activity titles, and ownership. MongoDB-unavailable requests return a real 503; no success fallback is generated.

## Frontend

- `/trips` — authenticated trip list/search.
- `/trips/new` — three-step trip creation flow.
- `/trips/:id` — authenticated trip editor.

The editor supports adding days and activities, editing day/activity fields, moving activities between days, keyboard-accessible move earlier/later controls, and duplicate/delete actions. Missing times remain unscheduled. Deterministic planning reminders are based only on entered data and never mutate the itinerary.
