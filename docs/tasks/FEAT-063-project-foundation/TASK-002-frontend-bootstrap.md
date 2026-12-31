# TASK-002: Bootstrap the React client

- **Status:** Done
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** Medium
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [PRD-384](../../prds/PRD-384-local-readiness.md), [TDR-010](../../tdrs/TDR-010-strict-typescript.md), [TDR-011](../../tdrs/TDR-011-npm.md), [TDR-012](../../tdrs/TDR-012-project-layout.md), [TDR-015](../../tdrs/TDR-015-react-vite.md), [TDR-021](../../tdrs/TDR-021-cli-pinning.md), [TDR-032](../../tdrs/TDR-032-feature-organization.md), [TDR-058](../../tdrs/TDR-058-unit-tests.md), [TDR-060](../../tdrs/TDR-060-browser-tests.md), [TDR-063](../../tdrs/TDR-063-delivery-pipelines.md), [TDR-064](../../tdrs/TDR-064-environment-parity.md), [TDR-069](../../tdrs/TDR-069-code-quality.md), [TDR-073](../../tdrs/TDR-073-quality-commands.md), [ARCH-055](../../ARCHITECTURE.md#arch-055), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** frontend/, .github/workflows/, compose.prod.yaml
- **Issue:** [#92](https://github.com/Mohamed-A-Zaki/task-management-app/issues/92)

## What
Provide an independently buildable Vite client container.

**Out of scope:** Shared controls in [TASK-012](TASK-012-localized-controls.md).

## Why
[PRD-384](../../prds/PRD-384-local-readiness.md) requires this outcome. The browser build needs reproducible evidence independent of the API.

## How
1. Review stable versions, licenses and runtime compatibility per [TDR-021](../../tdrs/TDR-021-cli-pinning.md). Replace the placeholder with an exact numeric version. Record the executed command.
2. From the repository root run `npm create --yes vite@<create-vite-version> frontend -- --template react-ts --no-interactive`. Keep a separate npm lockfile under `frontend/`.
3. Use npm to install approved tooling. Enable strict TypeScript, lint, module boundaries and Vitest. Remove generator examples and exercise the actual bootstrap.
4. Implement applicable [TDR-073](../../tdrs/TDR-073-quality-commands.md) scripts in frontend/ with file and feature selection. Fail on empty required selections.
5. Build the production Dockerfile and add only the owning service to `compose.prod.yaml`. Document applicable environment settings in `.env.example`.
6. Run the independent GitHub Actions workflow with clean install, lint, typecheck, tests, build and scans. Compare local results with CI and retain failure evidence.

## Acceptance criteria
- **Given** a clean frontend checkout, **When** npm ci and CI run, **Then** the locked client builds and tests without a backend checkout.
- **Given** a type error or failed scan, **When** CI evaluates the change, **Then** the job fails before publication.
- **Given** a production build, **When** Compose serves the assets, **Then** a browser loads the client without a development server or private configuration.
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
| frontend/ | Created | Independent React project, npm lockfile, strict checks, Vitest and Playwright |
| frontend/Dockerfile and frontend/Caddyfile | Created | Serve compiled assets as UID 1000 |
| compose.prod.yaml and .env.example | Updated | Loopback frontend service, health probe and documented port |
| .github/workflows/frontend.yml | Created | Independent clean install, quality gates, scan and production smoke tests |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Independent clean build | npm ci, npm run build, frontend-only Docker build context | Passed locally and on GitHub Actions. |
| 2 | Failure gates | Temporary null assignment, failing assertion, backend import and unavailable audit registry | Build failed with TS2322, tests, lint and scan each exited 1. No publication step. CI rejected invalid selections and enforced build and audit gates. |
| 3 | Production client | docker compose -f compose.prod.yaml up --build --wait frontend and npm run test:full | Healthy. Both Playwright locales passed before and after restart. Direct navigation loads compiled assets. Only index.html and assets are in the web root. |
| 4 | Medium and closure evidence | npm run lint, npm run typecheck, npm run test:related -- frontend/ .github/workflows/ compose.prod.yaml, npm run test:feature -- [FEAT-063](../../features/FEAT-063-project-foundation.md) | Two Vitest tests passed. Empty selection and unknown feature failed. npm run security found zero vulnerabilities. Hosted checks passed. |

Node 26.15.0 LTS, npm 11.21.3. Ran npm create --yes vite@9.4.2 frontend -- --template react-ts --no-interactive (MIT, compatible engine) twice in separate directories and compared TypeScript settings. Ran npm uninstall oxlint, npm install -D typescript@6 eslint typescript-eslint @eslint/js prettier vitest jsdom @playwright/test @commitlint/cli @commitlint/config-conventional and npx playwright install chromium --only-shell (1.66.1).

Initial browser tests found the SPA fallback returned HTML for /.env. A dedicated Caddy handler now returns 404. Rebuilt and verified both locales. No product screens, server operations, database or migrations are introduced. Staging is not provisioned.

[Frontend run 52994056549](https://github.com/Mohamed-A-Zaki/task-management-app/actions/runs/52994056549) passed on commit 544ec47f70271ddabade2cdd9a10f8ff534f37b4. The hosted clean install, lint, type checks, selection checks, production build, scan, Compose startup and browser tests matched the local results. After a Windows checkout exposed line-ending drift, frontend Git attributes were set to LF and local checks passed again.

### Deviations
The template selected TypeScript 7.1.2. npm rejected it because typescript-eslint 8.79.0 requires TypeScript below 6.1. The user approved the latest compatible TypeScript 6 release. The lockfile resolves 6.0.3.

### Follow-ups
None.
