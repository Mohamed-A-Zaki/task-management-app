# TASK-001: Bootstrap the NestJS backend

- **Status:** Done
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** Medium
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [PRD-384](../../prds/PRD-384-local-readiness.md), [TDR-010](../../tdrs/TDR-010-strict-typescript.md), [TDR-011](../../tdrs/TDR-011-npm.md), [TDR-012](../../tdrs/TDR-012-project-layout.md), [TDR-013](../../tdrs/TDR-013-modular-monolith.md), [TDR-014](../../tdrs/TDR-014-nestjs.md), [TDR-021](../../tdrs/TDR-021-cli-pinning.md), [TDR-058](../../tdrs/TDR-058-unit-tests.md), [TDR-059](../../tdrs/TDR-059-integration-tests.md), [TDR-063](../../tdrs/TDR-063-delivery-pipelines.md), [TDR-064](../../tdrs/TDR-064-environment-parity.md), [TDR-069](../../tdrs/TDR-069-code-quality.md), [TDR-073](../../tdrs/TDR-073-quality-commands.md), [ARCH-048](../../ARCHITECTURE.md#arch-048), [ARCH-055](../../ARCHITECTURE.md#arch-055), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/, .github/workflows/, compose.prod.yaml
- **Issue:** [#91](https://github.com/Mohamed-A-Zaki/task-management-app/issues/91)

## What
Provide an independently buildable API container.

**Out of scope:** Frontend setup.

## Why
[PRD-384](../../prds/PRD-384-local-readiness.md) requires this outcome. A broken API build must fail independently of the browser client.

## How
1. Review stable versions, licenses and runtime compatibility per [TDR-021](../../tdrs/TDR-021-cli-pinning.md). Replace the placeholder with an exact numeric version. Record the executed command.
2. From the repository root run `npx --yes @nestjs/cli@<nest-version> new backend --package-manager npm --skip-git --strict`. Keep a separate npm lockfile under `backend/`.
3. Use npm to install approved tooling. Enable strict TypeScript, lint, module boundaries and Vitest. Remove generator examples and exercise the actual bootstrap.
4. Implement applicable [TDR-073](../../tdrs/TDR-073-quality-commands.md) scripts in backend/ with file and feature selection. Fail on empty required selections.
5. Build the production Dockerfile and add only the owning service to `compose.prod.yaml`. Document applicable environment settings in `.env.example`.
6. Run the independent GitHub Actions workflow with clean install, lint, typecheck, tests, build and scans. Compare local results with CI and retain failure evidence.

## Acceptance criteria
- **Given** clean checkout, **When** CI runs npm ci and the backend checks, **Then** the locked build and real tests pass without frontend dependencies.
- **Given** an invalid test selection or broken build, **When** the pipeline runs, **Then** it fails without publishing an image.
- **Given** a production image, **When** Compose starts the API, **Then** the process starts without development tooling or embedded credentials.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable Medium checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded.

## Blockers
None.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-31
- **Finished:** 2026-12-31
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| backend/ | Created | Independent strict Nest API, foundation composition, npm lockfile, Vitest suites, quality scripts and production image |
| .github/workflows/backend.yml | Created | Independent checks and Compose startup without publishing |
| compose.prod.yaml, .env.example, .gitignore | Created | Internal API listener, runtime configuration and local environment exclusions |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Independent locked build | npm ci, lint, typecheck, build, security and bootstrap tests on Node 26.15.0 with npm 11.21.3 | Local pass, 8 unit and 1 HTTP test. Hosted CI passed. |
| 2 | Reject invalid inputs and broken builds | Empty file selection, unknown feature, intentionally failing assertion and null assignment (TS2322) each exited 1. Forbidden deep import and formatting drift rejected. Workflow has no publish step. | Passed locally. Hosted CI rejected invalid selections. |
| 3 | Production startup | docker compose -f compose.prod.yaml up --build --wait --wait-timeout 60 api | Healthy. UID 1000, no TypeScript or .env in app directory. Internal GET / returned 404 as expected. |
| 4 | Medium and closure evidence | npm run lint, npm run typecheck, npm run test:related -- backend/ .github/workflows/ compose.prod.yaml and npm run test:feature -- [FEAT-063](../../features/FEAT-063-project-foundation.md) | Passed locally and on GitHub Actions. |

Commands run from the repository root: `npx --yes @nestjs/cli@12.1.0 new backend --package-manager npm --skip-git --strict`. Repeated in an empty temporary directory and confirmed strict ESM settings, independent lockfile and matching runtime dependencies except removed Observe integration.

In backend: `npx nest generate module modules/foundation` (12.1.0), `npm uninstall @nestjs/observe @nestjs/mau oxlint oxlint-tsgolint`, `npm install -D eslint typescript-eslint @commitlint/cli @commitlint/config-conventional`, `npm install -D @nestjs/cli@12.1.0`. Initial audit and `npm audit fix --ignore-scripts` reported two moderate findings. Applied `npm pkg set overrides.minimatch=11.0.31` and `npm install`. Clean install, `npm run security` and Docker build audit reported zero vulnerabilities. Rebuilt successfully after removing the negative fixtures.

[Backend run 52982774441](https://github.com/Mohamed-A-Zaki/task-management-app/actions/runs/52982774441) passed on commit `357432d`, including clean install, commit lint, quality checks, invalid selection checks, build, audit and Compose startup. This bootstrap has no business routes, database, migrations or UI. Staging is not provisioned.

### Deviations
None.

### Follow-ups
None.
