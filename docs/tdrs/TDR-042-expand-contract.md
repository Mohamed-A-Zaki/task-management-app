# TDR-042: Evolve schemas through expand and contract

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-001](../prds/PRD-001-one-account-per-email.md), [PRD-011](../prds/PRD-011-session-duration.md)

## Context
Existing sessions and account data must survive rolling releases. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use [Prisma Migrate](TDR-017-prisma.md) to expand compatibly, backfill and validate, transition readers and writers, then contract only after older consumers and rollback dependencies are gone. Review custom SQL in generated migrations for database-specific features such as RLS. Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Evolve schemas through expand and contract (chosen)
- Pros: Old and new application versions can overlap.
- Cons: Intermediate schemas require extra testing and storage.

### B. Alternative
- Why not: A single destructive migration shortens rollout but can break running clients.

## Consequences
Review locks and backfill impact before deployment. Keep the expanded schema compatible with application rollback.

## Verification
Rehearse on representative data under concurrent traffic with both versions, verify uninterrupted service and rollback before contraction, then validate the final schema.

## Revisit when
A schema change cannot be staged without blocking live requests.
