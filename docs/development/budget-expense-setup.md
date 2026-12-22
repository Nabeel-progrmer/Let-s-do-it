# Budget and expense setup

No new environment variable is required. The budget feature uses the existing authenticated API and MongoDB connection. The exchange-rate provider is Frankfurter (`https://api.frankfurter.app/latest`) and does not require an application credential.

Run:

```powershell
npm --prefix backend run dev
npm --prefix frontend run dev
```

Open an owned trip at `/trips/:id`. Set a budget currency and total, add category allocations, then record expenses. Leave the custom split field blank for an exact equal split. For custom allocation, enter values such as `Traveller 1=33.34, Traveller 2=33.33`; the server verifies the minor-unit total.

If the rate provider is unavailable, the expense remains stored in its original currency and the summary marks converted totals as partial/unavailable. No rate is invented. The user can retry the summary later. Same-currency expenses do not require the external provider.

Verification commands:

```powershell
npm --prefix backend run check
npm --prefix backend test
npm --prefix backend run verify:budget-integration
npm --prefix frontend run lint
```

The integration probe uses a process-local DNS diagnostic override, creates temporary records, verifies budget/expense CRUD and split reconciliation through HTTP, and cleans up. It must not be used as a production seed command.
