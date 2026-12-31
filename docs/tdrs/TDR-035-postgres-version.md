# TDR-035: Require PostgreSQL 18 or a compatible newer release

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-001](../prds/PRD-001-one-account-per-email.md)

## Context
The database must provide native UUIDv7 defaults. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
Approved in the [database UUIDv7 choice](TDR-036-native-uuidv7.md) and confirmed separately in the batch summary.

## Decision
Use PostgreSQL 18 or a newer compatible stable major. Select the actual release after checking Prisma, extensions and backup tooling under the [version policy](README.md#version-policy). Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Require PostgreSQL 18 or a compatible newer release (chosen)
- Pros: All writers can rely on the same built-in identifier function.
- Cons: Older server images are excluded.

### B. Alternative
- Why not: Older versions broaden hosting options but require another UUIDv7 generator.

## Consequences
Use the selected major consistently in local, test and deployment environments.

## Verification
Check server_version_num is at least 180000 and run native UUID generation, migration and restore smoke tests on the selected image.

## Revisit when
An extension or restore tool blocks the selected major.
