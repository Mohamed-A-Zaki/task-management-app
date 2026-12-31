# TDR-063: Use separate GitHub Actions pipelines for both projects

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Independent builds share a versioned API contract. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 66](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Run lint, type checks, tests, builds and scans for each project. For authorized deployments publish images to GHCR and deploy over SSH with the [migration step](TDR-043-migration-deploy.md) and prior image rollback. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use separate GitHub Actions pipelines for both projects (chosen)
- Pros: Failures can be traced to the owning build.
- Cons: Contract changes require coordination across pipelines.

### B. Alternative
- Why not: One combined build simplifies coordination but loses independent delivery.

## Consequences
Contract changes require coordination across pipelines. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Rehearse a failed test, a failed migration and rollback to a compatible prior image. Verify failed gates stop deployment.

## Revisit when
Image distribution or deployment tooling changes.
