# Group travel architecture

The group feature is a modular-monolith extension. Express routes call a group controller, which loads the group and checks membership before every read or write. MongoDB models are `Group`, `GroupInvitation`, `GroupPoll`, `GroupMessage`, `GroupActivity`, and `Notification`. The existing `Trip` is referenced as `Group.sharedTrip`; no second itinerary engine is created. Existing `Expense` records reference that trip and group endpoints aggregate them without changing monetary calculations.

The frontend uses the existing Next.js App Router and Tailwind tokens. Group pages are `/groups` and `/groups/[id]`; all custom styles remain in `frontend/src/styles/globals.css`.

Itinerary writes include the current group `revision`. A stale revision produces `409 EDIT_CONFLICT`, preventing silent overwrites. Activity writes create a deduplicated activity record and user-specific notifications for current members.
