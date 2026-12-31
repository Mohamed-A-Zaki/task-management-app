# TASK-001: Bootstrap the NestJS backend

- **Status:** Ready
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** Medium
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [PRD-384](../../prds/PRD-384-local-readiness.md), [TDR-010](../../tdrs/TDR-010-strict-typescript.md), [TDR-011](../../tdrs/TDR-011-npm.md), [TDR-012](../../tdrs/TDR-012-project-layout.md), [TDR-013](../../tdrs/TDR-013-modular-monolith.md), [TDR-014](../../tdrs/TDR-014-nestjs.md), [TDR-021](../../tdrs/TDR-021-cli-pinning.md), [TDR-058](../../tdrs/TDR-058-unit-tests.md), [TDR-059](../../tdrs/TDR-059-integration-tests.md), [TDR-063](../../tdrs/TDR-063-delivery-pipelines.md), [TDR-064](../../tdrs/TDR-064-environment-parity.md), [TDR-069](../../tdrs/TDR-069-code-quality.md), [TDR-073](../../tdrs/TDR-073-quality-commands.md), [ARCH-048](../../ARCHITECTURE.md#arch-048), [ARCH-055](../../ARCHITECTURE.md#arch-055), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/, .github/workflows/, compose.prod.yaml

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
