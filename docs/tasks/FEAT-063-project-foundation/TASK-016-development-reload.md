# TASK-016: Enable live development in Compose

- **Status:** Done
- **Date:** 2027-01-01
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-003](TASK-003-local-stack.md)
- **Blocked by:** None
- **Sources:** [PRD-384](../../prds/PRD-384-local-readiness.md), [TDR-074](../../tdrs/TDR-074-development-reload.md), [TDR-064](../../tdrs/TDR-064-environment-parity.md), [TDR-013](../../tdrs/TDR-013-modular-monolith.md), [TDR-015](../../tdrs/TDR-015-react-vite.md), [ARCH-049](../../ARCHITECTURE.md#arch-049), [ARCH-055](../../ARCHITECTURE.md#arch-055), [quality matrix](../../QUALITY.md)
- **Touches:** compose.yaml, .env.example, backend/Dockerfile.dev, frontend/Dockerfile.dev, frontend/vite.config.ts, frontend/scripts/, backend/scripts/select.js, .github/workflows/frontend.yml, frontend/README.md

## What
Run a live development stack with a single Compose command on Windows Docker Desktop.

**Out of scope:** Production changes, product screens, database migrations and deployment.

## Why
[TDR-074](../../tdrs/TDR-074-development-reload.md) shortens the edit cycle while retaining the local production rehearsal required by [PRD-384](../../prds/PRD-384-local-readiness.md).

## How
1. Build separate development images with npm ci. Mount source without host dependencies or credentials. Use Vite HMR and the existing Nest CLI in watch mode for each backend entry point.
2. Configure compose.yaml with loopback-only ports, private PostgreSQL and Redis, independent development storage and polling for shared files. Document startup, logs, rebuild and shutdown.
3. Exercise mounted edits in isolation with Playwright and Docker. Check process restarts without container replacement and verify production remains independent.
4. Extend file selection and CI, run High checks and obtain independent QA and review.

## Acceptance criteria
- **Given** configured credentials, **When** docker compose up -d runs, **Then** six services start, Vite is available on localhost:5173 and the API on localhost:3000.
- **Given** a running browser, **When** a React component changes, **Then** its output updates without a page reload.
- **Given** backend source changes, **When** watch mode recompiles, **Then** API, worker and realtime restart without replacing containers.
- **Given** both configurations, **When** inspected, **Then** development storage is separate, data ports stay private and production still passes its rehearsal.
- **Given** missing secrets, **When** starting development, **Then** startup fails without exposing secrets.

## Blockers
None.

## Open questions
None.

## Planning decisions
**Q1:** How should the approved development plan proceed?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Approve, implement, test, review and merge | Yes | Yes |
| B | Approve planning only | | |
| C | Revise the plan | | |
| D | Not decided yet | | |

**Outcome:** Approved option A before [TASK-004](TASK-004-database-baseline.md).

## Spec changes
Added [TDR-074](../../tdrs/TDR-074-development-reload.md). Production behavior under [TDR-064](../../tdrs/TDR-064-environment-parity.md) remains unchanged.

## Implementation record

- **Started:** 2026-12-31
- **Finished:** 2027-01-01
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| compose.yaml, .env.example | Updated | Loopback development stack, shared source polling and distinct project storage |
| backend/Dockerfile.dev, frontend/Dockerfile.dev | Added | Independent npm ci installs running as node |
| frontend/vite.config.ts, frontend/README.md | Updated | Docker polling and local commands |
| frontend/scripts/development.js, both scripts/select.js, .github/workflows/frontend.yml | Added and updated | Temporary source probes, selection and CI |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | One-command startup | docker compose up -d and docker compose ps | Six healthy services. Vite returned 200 on 5173 and API returned the expected 404 on 3000. |
| 2 | React Fast Refresh | node scripts/development.js in frontend | Chromium observed the changed component with the same document marker. |
| 3 | Process restarts | Edit a shared temporary source, check all three process markers and unchanged container IDs | Passed locally. Forced child exits made worker and realtime unhealthy. Both recovered after the edit was repaired. |
| 4 | Isolation and production | Inspect project names and ports, node test/stack.mjs in backend and npm run test:e2e in frontend against static assets | Distinct volumes, no published data ports. Production rehearsal and both browser locales passed. |
| 5 | Missing configuration | Run a disposable PostgreSQL service with a blank app password and a random admin marker | Rejected with exit 1 and no marker in the output. |

High checks in both projects included npm run lint, npm run typecheck, npm run test:related with the checker paths, npm run test:e2e and npm run security. Backend passed 8 unit and 10 end-to-end tests after a startup timeout under concurrent builds. Frontend passed 2 Vitest and 2 browser tests. Both audits reported zero findings.

Docker Compose 5.8.1 built development images with Node 26.15.0 and npm ci. The original shell wrapper left the old API holding its port. Nest now uses --no-shell. Test fixtures moved to an ignored project directory after Windows file sharing and Playwright cleanup interfered with temporary mounts. Local sdd-qa passed. The sdd-reviewer recheck passed after adding child-process health checks and isolating the test port.

[Frontend CI](https://github.com/Mohamed-A-Zaki/task-management-app/actions/runs/53173473106) and [Backend CI](https://github.com/Mohamed-A-Zaki/task-management-app/actions/runs/53173473109) passed on be27973f1313f157e2996b305639ce1ce2ee07db. Hosted live reload, recovery and production checks matched local results.

### Deviations
None.

### Follow-ups
None.
