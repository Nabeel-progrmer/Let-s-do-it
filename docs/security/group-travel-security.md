# Group travel security

## Permissions

| Role | Read | Edit group | Members/invites | Itinerary/discussion | Polls | Expenses | Archive/delete |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Owner | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Admin | Yes | Yes | Yes | Yes | Yes | Yes | No |
| Member | Yes | No | No | Yes | Vote | Yes | No |
| Viewer | Yes | No | No | No | Vote | No | No |

Every group operation queries the target group and checks an active member on the backend. Roles are never accepted from the frontend for authorization. Invitation tokens are random 256-bit values; only SHA-256 hashes are stored, and tokens expire after seven days. Invitations are bound to the invited email/user and duplicate pending invitations are rejected.

Private group data, notifications, activity, messages, polls and expenses are filtered by the authenticated user's group membership. Itinerary writes use optimistic revision checks. Messages are length-limited and stored as text. CSRF protection is applied to all mutating routes through the existing middleware.

No background location tracking or automatic safety sharing is added. Email delivery, live AI, MongoDB and external providers remain explicit integration prerequisites.
