# TDR-024: Keep server state in TanStack Query

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md), [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Resends and email corrections can change what a pending user sees. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 13](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Keep server data in TanStack Query. Define query keys and requests in feature services. Roll back failed optimistic updates and wait for server confirmation of authentication changes. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Keep server state in TanStack Query (chosen)
- Pros: Consumers share a consistent cache.
- Cons: Cache invalidation must account for identity changes.

### B. Alternative
- Why not: Per-component requests are simple in isolation but can display inconsistent pending states.

## Consequences
Clear user-scoped cache entries on sign-out. Never copy them into [UI stores](TDR-025-ui-state.md).

## Verification
Reject a correction and verify the old address remains visible. Sign out, change accounts and check that cached data does not cross accounts.

## Revisit when
Cache isolation or rollback fails under concurrent requests.
