# Next.js build recovery evidence

Audit date: 2026-12-20

## Reproduction

From the repository root:

```text
npm run build
```

In the restricted managed execution context, Next.js 14.2.35 failed during `Creating an optimized production build ...` with `Error: spawn EPERM` from `next/dist/compiled/jest-worker` / `ChildProcessWorker.initialize`. The failure happened before application compilation.

## Recovery verification

The exact same command was run with normal Windows process permissions, without source changes intended to bypass workers. Result: exit code 0.

Observed successful stages:

- Compiled successfully.
- Linting and validity checks completed.
- Static page generation completed for 44 routes.
- Page optimization and build trace collection completed.
- `.next` production output was generated.

The original workspace was not moved or deleted. The evidence points to the restricted process-spawn/OneDrive-managed environment as the blocker.

## Preventive procedure

Use a normal Windows PowerShell session with child-process creation allowed. If the local endpoint-security policy still blocks the build, preserve the current workspace and make a separate copy under a non-OneDrive development path. Install with the checked-in lockfiles and rerun:

```text
npm install
npm --prefix frontend install
npm --prefix backend install
npm run lint
npm --prefix backend run check
npm --prefix backend test
npm run build
```

Do not commit a worker-disabling workaround unless it is separately tested and justified for the deployment environment.
