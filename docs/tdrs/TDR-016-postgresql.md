# TDR-016: Use PostgreSQL as the relational database

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-001](../prds/PRD-001-one-account-per-email.md), [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Concurrent registration and token consumption require consistent writes. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 5](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use PostgreSQL for persistent relational state and transactions.

## Options considered
### A. Use PostgreSQL as the relational database (chosen)
- Pros: Uniqueness and atomic changes can be enforced at the database boundary.
- Cons: Connections and recovery need operational management.

### B. Alternative
- Why not: A document store supports flexible records but complicates the relational constraints required here.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Exercise uniqueness and rollback against a real database in integration tests.

## Verification
Race duplicate registrations and concurrent uses of one reset link against PostgreSQL and verify one successful write per invariant.

## Revisit when
Measured contention exceeds the release target.
