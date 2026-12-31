# TASK-002: Bootstrap the React client

- **Status:** Ready
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** Medium
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [PRD-384](../../prds/PRD-384-local-readiness.md), [TDR-010](../../tdrs/TDR-010-strict-typescript.md), [TDR-011](../../tdrs/TDR-011-npm.md), [TDR-012](../../tdrs/TDR-012-project-layout.md), [TDR-015](../../tdrs/TDR-015-react-vite.md), [TDR-021](../../tdrs/TDR-021-cli-pinning.md), [TDR-032](../../tdrs/TDR-032-feature-organization.md), [TDR-058](../../tdrs/TDR-058-unit-tests.md), [TDR-060](../../tdrs/TDR-060-browser-tests.md), [TDR-063](../../tdrs/TDR-063-delivery-pipelines.md), [TDR-064](../../tdrs/TDR-064-environment-parity.md), [TDR-069](../../tdrs/TDR-069-code-quality.md), [TDR-073](../../tdrs/TDR-073-quality-commands.md), [ARCH-055](../../ARCHITECTURE.md#arch-055), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** frontend/, .github/workflows/, compose.prod.yaml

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
