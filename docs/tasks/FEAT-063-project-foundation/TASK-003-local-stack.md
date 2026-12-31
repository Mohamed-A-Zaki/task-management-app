# TASK-003: Rehearse the local runtime stack

- **Status:** Done
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-001](TASK-001-backend-bootstrap.md), [TASK-002](TASK-002-frontend-bootstrap.md)
- **Blocked by:** None
- **Sources:** [PRD-384](../../prds/PRD-384-local-readiness.md), [TDR-012](../../tdrs/TDR-012-project-layout.md), [TDR-013](../../tdrs/TDR-013-modular-monolith.md), [TDR-018](../../tdrs/TDR-018-redis-bullmq.md), [TDR-035](../../tdrs/TDR-035-postgres-version.md), [TDR-052](../../tdrs/TDR-052-secret-storage.md), [TDR-064](../../tdrs/TDR-064-environment-parity.md), [ARCH-048](../../ARCHITECTURE.md#arch-048), [ARCH-049](../../ARCHITECTURE.md#arch-049), [ARCH-056](../../ARCHITECTURE.md#arch-056), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** compose.yaml, compose.prod.yaml, backend/src/common/config/, backend/src/common/connections/, backend/src/entrypoints/, backend/src/modules/foundation/, backend/package.json, backend/package-lock.json, deploy/postgres/, .env.example, backend/test/, backend/scripts/select.js, .github/workflows/
- **Issue:** [#93](https://github.com/Mohamed-A-Zaki/task-management-app/issues/93)

## What
Run both applications with private data services under validated configuration.

**Out of scope:** Production deployment and migrations owned by [TASK-004](TASK-004-database-baseline.md).

## Why
[PRD-384](../../prds/PRD-384-local-readiness.md) requires this outcome. Independent images alone cannot establish service connectivity.

## How
1. Document required configuration in .env.example using placeholders. Validate each process configuration in backend/src/common/config/ before opening listeners or starting jobs. Report missing or blank keys without values.
2. Initialize a restricted local PostgreSQL login in deploy/postgres/. Configure compose.yaml for development and compose.prod.yaml for local production verification. Reuse the independent application builds. Keep PostgreSQL and Redis on private networks with no host ports. Configure Redis AOF and noeviction, persistent storage and service health checks.
3. Install approved clients via npm. Wire process-specific connections through FoundationModule. Start API, realtime and worker independently from backend/src/entrypoints/ using the same backend image. Supply only the settings each service requires. Verify API startup alone creates neither a worker nor a realtime listener.
4. Extend backend/scripts/select.js to cover both Compose files and the changed paths. Add backend/test/ coverage for validation, startup isolation and connectivity. Keep empty and unknown selections failing.
5. Exercise both stacks locally and run the production rehearsal in GitHub Actions with isolated test credentials. Verify frontend routing, backend service connections, external isolation and recovery after restart. Check logs and browser assets for dummy secret markers.
6. Run the High checks from the quality matrix, including related tests, end-to-end tests and security scans. Record local and hosted evidence and resolve findings from sdd-qa and sdd-reviewer before closure.

## Acceptance criteria
- **Given** documented .env.example settings, **When** the production stack starts, **Then** the apps reach their intended services with separate runtime entry points.
- **Given** a missing required secret, **When** startup validates configuration, **Then** it fails without printing the value.
- **Given** an external client, **When** it tries direct database or Redis access, **Then** private services are unreachable.
- **Given** the API alone, **When** it starts, **Then** neither a realtime listener nor a job consumer starts.
- **Given** a healthy stack, **When** services restart, **Then** health checks recover, the client loads and backend connections succeed again.
- **Given** a dummy secret marker, **When** startup succeeds or fails, **Then** logs and client assets contain no marker.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
None.

## Open questions
None.

## Planning decisions
**Q1:** Do you approve the plan?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Approve the plan, expand file scope and mark the task Ready | Yes | Yes |
| B | Revise the plan before approval | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen. Include environment documentation, tests, test selection and CI. Both prerequisites are Done on main.

**Q2:** Expand the scope?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Include npm files, FoundationModule, connections and local restricted PostgreSQL role initialization | Yes | Yes |
| B | Plan a separate connectivity task | | |
| C | Not decided yet | | |

**Outcome:** Approved option A.

**Q3:** How to check connectivity before Prisma?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Use pg for SELECT 1 only, ioredis, BullMQ and Socket.IO Redis adapter without business events or user connections | Yes | Yes |
| B | Replan Prisma first | | |
| C | Not decided yet | | |

**Outcome:** Approved option A.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-31
- **Finished:** 2026-12-31
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| compose.yaml, compose.prod.yaml, .env.example, deploy/postgres/ | Added and updated | Shared local configuration, private services, persistent volumes and restricted login |
| backend/package.json, backend/package-lock.json | Updated | Runtime clients and Testcontainers |
| backend/src/common/, backend/src/modules/foundation/, backend/src/entrypoints/ | Added and updated | Validate settings and initialize independent processes |
| backend/test/, backend/scripts/select.js, .github/workflows/backend.yml | Added and updated | High checks, role isolation and full stack rehearsal |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Connectivity | npm run test:services and both Compose rehearsals | PostgreSQL 18.7 accepted SELECT 1 and denied DDL. Redis 8.12.2 confirmed AOF and noeviction. All six services healthy. |
| 2 | Missing secrets | runtime.e2e-spec.ts and stack.mjs | Blank Redis or app settings rejected. PostgreSQL rejected blank credentials before initialization and on volume reuse. |
| 3 | Isolation | Inspect host bindings and attempt TCP connections from frontend | No published data ports. Both connection attempts failed. |
| 4 | API alone | providers.e2e-spec.ts and API-only startup | No queue or realtime providers started by API. |
| 5 | Recovery | Restart data services and start applications again | Health, asset retrieval and API probe passed again. |
| 6 | Secret handling | Scan startup errors, service logs and served HTML and JavaScript for generated markers | No markers found. |
| 7 | High checks | lint, typecheck, related selection for all touched paths, e2e, security and build | 8 unit and 10 end-to-end tests passed locally. Empty selection and unknown feature rejected. Zero audit findings. Hosted checks passed. |

Node 26.15.0 and npm 11.21.3. Ran npm install pg ioredis bullmq socket.io @socket.io/redis-adapter and npm install -D @types/pg testcontainers. Ran npm run test:services, node test/stack.mjs compose.yaml and node test/stack.mjs with Docker Compose 5.8.1. Initial restart checks reused the old dynamic frontend port. The probe now resolves the current port on each visit. Corrected the temporary readiness mount syntax before repeating both runs.

Independent sdd-qa and sdd-reviewer rechecks passed after adding PostgreSQL credential guards and provider-level isolation tests. No business handlers, user sessions, migrations or deployment are included.

[Backend CI](https://github.com/Mohamed-A-Zaki/task-management-app/actions/runs/53000807864) and [Frontend CI](https://github.com/Mohamed-A-Zaki/task-management-app/actions/runs/53000807805) passed for 29249873cdbac8e519c73e46b388c9ef32fc011b. Hosted results matched the clean local install, build, lint, type checks, tests, audit and production rehearsal. Both frontend Playwright locales passed locally and on CI.

### Deviations
Approved scope additions and connectivity choices are recorded under Q2 and Q3 above.

### Follow-ups
The migration task still needs its implementation plan after merge.
