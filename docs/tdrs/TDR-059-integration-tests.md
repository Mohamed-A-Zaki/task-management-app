# TDR-059: Use Testcontainers with real PostgreSQL and Redis

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-011](../prds/PRD-011-session-duration.md)

## Context
RLS and Redis atomic operations depend on actual engines. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 62](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Run integration tests with Testcontainers using compatible PostgreSQL and Redis versions. Apply reviewed migrations and execute application queries under runtime privileges. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use Testcontainers with real PostgreSQL and Redis (chosen)
- Pros: Tests exercise real policies and transactions.
- Cons: Container startup consumes CI resources.

### B. Alternative
- Why not: In-memory fakes are faster but cannot reproduce native RLS or concurrency.

## Consequences
Container startup consumes CI resources. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Run isolation, transaction rollback, concurrent failure and session revocation cases from a clean database.

## Revisit when
CI cannot reproduce production engine behavior.
