# Travel DNA setup

Travel DNA is available after authentication at `/onboarding` and `/settings/preferences`. It is optional, can be saved progressively, and can be reset with `DELETE /api/users/me/travel-dna`.

API endpoints:

- `GET /api/users/me/travel-dna`
- `PUT` or `PATCH /api/users/me/travel-dna`
- `DELETE /api/users/me/travel-dna`
- `GET /api/users/me/personalization`
- `PATCH /api/users/me/personalization`

All preference values are allowlisted server-side. Recommendations are sample content until MP-04 supplies destination data.
