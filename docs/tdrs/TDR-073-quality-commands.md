# TDR-073: Standardize npm quality scripts per project

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-384](../prds/PRD-384-local-readiness.md), [PRD-385](../prds/PRD-385-protected-access.md), [PRD-386](../prds/PRD-386-workspace-isolation.md), [PRD-387](../prds/PRD-387-server-permissions.md), [PRD-388](../prds/PRD-388-event-processing.md), [PRD-389](../prds/PRD-389-interface-direction.md), [PRD-390](../prds/PRD-390-operational-alerts.md), [PRD-391](../prds/PRD-391-verified-recovery.md), [PRD-392](../prds/PRD-392-verified-rollback.md), [TDR-058](TDR-058-unit-tests.md), [TDR-059](TDR-059-integration-tests.md), [TDR-060](TDR-060-browser-tests.md), [TDR-061](TDR-061-permission-matrix.md), [TDR-062](TDR-062-load-tests.md), [TDR-063](TDR-063-delivery-pipelines.md), [TDR-069](TDR-069-code-quality.md)

## Context
Independent frontend and backend pipelines need reproducible local checks. This applies to [R1 Project Foundation](../features/FEAT-063-project-foundation.md).

## Options offered and your choice
**Question:** How should the two projects expose quality checks?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Use common npm script names for applicable checks and mark them planned until tested | Yes | Yes |
| B | Document direct tool commands per project | No | No |
| C | Not decided yet | No | No |

## Decision
Run applicable scripts independently from frontend/ and backend/ locally and in CI. Use the [quality matrix](../QUALITY.md) for risk and release gates. The approved command contract is planned until each script is implemented and verified.

```sh
npm run lint
npm run typecheck
npm run test:related -- {files}
npm run test:feature -- {feature}
npm run test:e2e
npm run test:full
npm run security
npm run build
```

Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use common npm script names for applicable checks and mark them planned until tested (chosen)
- Pros: Provides consistent entry points while keeping separate lockfiles.
- Cons: Both projects must maintain the scripts and selection logic.

### Alternatives
- Why not: Direct commands minimize wrappers but duplicate tool-specific invocation details across local checks and CI.

## Consequences
Document script availability separately for each project. Build and release checks remain mandatory even when the checker omits them.

## Verification
Compare local and CI runs. Verify file and feature selection, a failing test, a failed build and a failed scan. Missing applicable scripts and empty required selections cannot count as passing.

## Revisit when
A tool or project layout change breaks selection or CI parity.
