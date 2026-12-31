# TDR-037: Scope tenant relationships with composite foreign keys

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md)

## Context
Row visibility alone does not establish that related records belong to the same workspace. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Apply [the tenant constraint convention](../../ref/DATABASE.md) (line 10) with UNIQUE(workspace_id, id) on tenant tables and composite references from (workspace_id, x_id) to (workspace_id, id) for tenant-to-tenant relationships. Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Scope tenant relationships with composite foreign keys (chosen)
- Pros: The database rejects mismatched parent references.
- Cons: Composite indexes consume additional storage.

### B. Alternative
- Why not: Single-column references are smaller but cannot enforce matching workspace ownership.

## Consequences
Keep references to global identity records separate from tenant-to-tenant constraints.

## Verification
Inspect the constraints and attempt a cross-workspace child insert and reassignment under controlled test privileges. Verify a foreign-key violation and a successful same-workspace control.

## Revisit when
A new relationship deliberately spans workspace boundaries.
