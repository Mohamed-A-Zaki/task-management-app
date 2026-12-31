# TDR-044: Centralize authorization in common/permissions

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-004](../prds/PRD-004-email-verification.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
A protected operation may arrive through HTTP or a worker. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 48](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Keep policies pure in common/permissions. The access module loads grants and the application layer evaluates resource:action checks across API, realtime, search and worker paths. Return effective grants to the UI for presentation only. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Centralize authorization in common/permissions (chosen)
- Pros: One policy serves multiple entry points.
- Cons: Each caller must supply the correct actor and resource.

### B. Alternative
- Why not: Controller-only checks are easy to wire but miss background operations.

## Consequences
Each caller must supply the correct actor and resource. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Test the same denied action through HTTP and a job, including a revoked grant and a different workspace.

## Revisit when
An access path bypasses the application layer.
