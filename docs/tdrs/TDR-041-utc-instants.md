# TDR-041: Store instants as timestamptz and use UTC

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Verification, lockout and reset deadlines must agree across environments. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use PostgreSQL timestamptz for instants with UTC as the application and database time convention. Preserve user timezone and date-only semantics separately under technical decision 36. Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Store instants as timestamptz and use UTC (chosen)
- Pros: Instants can be compared across time zones.
- Cons: Display still needs an explicit timezone.

### B. Alternative
- Why not: Local timestamps simplify display in one region but become ambiguous during clock changes.

## Consequences
Compute deadlines from instants and localize at presentation time. Do not infer session expiry from timestamps.

## Verification
Round-trip equivalent offsets and test deadline boundaries across a daylight-saving change. Verify date-only values do not shift.

## Revisit when
A domain value requires calendar semantics beyond an instant.
