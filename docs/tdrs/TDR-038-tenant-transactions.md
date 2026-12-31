# TDR-038: Run tenant queries through withTenant transactions

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Pooled connections can outlive a single request. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use the shared withTenant() helper for every tenant read and write. Keep all queries on the transaction client and set app.workspace_id locally only after [membership verification](TDR-039-membership-context.md) for user requests. Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Run tenant queries through withTenant transactions (chosen)
- Pros: Context is scoped to the transaction.
- Cons: Long transactions occupy pooled connections.

### B. Alternative
- Why not: Connection-wide settings avoid repeated setup but risk carrying context between requests.

## Consequences
Pass the transaction client through repositories and keep external network calls outside the transaction.

## Verification
Reuse one pooled connection across two workspaces after both commit and rollback. Confirm no previous tenant access survives and unscoped tenant queries fail closed.

## Revisit when
A connection pool or adapter cannot preserve transaction affinity.
