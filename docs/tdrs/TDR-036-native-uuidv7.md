# TDR-036: Generate UUIDv7 identifiers in PostgreSQL

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-001](../prds/PRD-001-one-account-per-email.md)

## Context
Both Prisma and direct SQL create records. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** Where should new UUIDv7 values be generated?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | PostgreSQL uuidv7() on version 18 or a compatible newer release | Yes | Yes |
| B | Prisma uuid(7) with explicit IDs in direct SQL | | |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
Use the [native PostgreSQL function](https://www.postgresql.org/docs/18/functions-uuid.html) as the database default for UUID primary keys under [the primary key convention](../../ref/DATABASE.md) (line 9) on [PostgreSQL 18 or later](TDR-035-postgres-version.md). Represent the default in Prisma as `dbgenerated("uuidv7()")`. Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Generate UUIDv7 identifiers in PostgreSQL (chosen)
- Pros: Both write paths share one default.
- Cons: Identifiers depend on database support.

### B. Alternative
- Why not: Prisma uuid(7) supplies identifiers to ORM writes but direct SQL needs a separate generator.

## Consequences
Keep readable workspace identifiers distinct from primary keys. Never use record identifiers as authentication secrets.

## Verification
Insert through Prisma and SQL without supplying IDs. Inspect generated DDL and verify unique version-7 UUIDs from both paths.

## Revisit when
A supported writer must allocate identifiers offline.
