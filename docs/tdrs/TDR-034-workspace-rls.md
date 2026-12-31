# TDR-034: Isolate workspaces with PostgreSQL row-level security

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-004](../prds/PRD-004-email-verification.md), [PRD-008](../prds/PRD-008-pending-access.md)

## Context
A global account may access more than one workspace. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use one shared database with RLS on every tenant table. Restrict reads and writes by workspace context with only the [documented RLS exceptions](../../ref/DATABASE.md) (line 20). Keep global identity tables outside workspace scoping. Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Isolate workspaces with PostgreSQL row-level security (chosen)
- Pros: One schema serves every workspace.
- Cons: Policy omissions can expose data.

### B. Alternative
- Why not: Separate databases isolate storage but multiply provisioning and migration work.

## Consequences
Review policy coverage alongside [role grants](TDR-040-database-roles.md) and keep application authorization in place.

## Verification
As the runtime role, test same-workspace access, cross-workspace reads and writes, missing context and the narrow self-membership exception.

## Revisit when
A residency requirement mandates physical isolation.
