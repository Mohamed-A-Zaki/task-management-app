# TASK-004: Establish compatible Prisma migrations

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-003](TASK-003-local-stack.md)
- **Blocked by:** [TASK-003](TASK-003-local-stack.md) must be Done
- **Sources:** [PRD-384](../../prds/PRD-384-local-readiness.md), [TDR-016](../../tdrs/TDR-016-postgresql.md), [TDR-017](../../tdrs/TDR-017-prisma.md), [TDR-035](../../tdrs/TDR-035-postgres-version.md), [TDR-036](../../tdrs/TDR-036-native-uuidv7.md), [TDR-040](../../tdrs/TDR-040-database-roles.md), [TDR-041](../../tdrs/TDR-041-utc-instants.md), [TDR-042](../../tdrs/TDR-042-expand-contract.md), [TDR-043](../../tdrs/TDR-043-migration-deploy.md), [ARCH-050](../../ARCHITECTURE.md#arch-050), [DB-022](../../DATABASE.md#db-022), users, sessions, [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/prisma/, backend/src/common/db/, .github/workflows/
- **Issue:** [#94](https://github.com/Mohamed-A-Zaki/task-management-app/issues/94)

## What
Establish a reviewed PostgreSQL baseline using separate migration and runtime roles.

**Out of scope:** Workspace policies in [TASK-007](TASK-007-workspace-isolation.md).

## Why
[PRD-384](../../prds/PRD-384-local-readiness.md) requires this outcome. Unreviewed schema changes can prevent rollback.

## How
Blocked: to be planned once [TASK-003](TASK-003-local-stack.md) reach Done.

## Acceptance criteria
- **Given** a development database, **When** the local Prisma CLI generates a create-only migration and client, **Then** review confirms approved keys, indexes and UTC types.
- **Given** an existing committed row, **When** the migrator applies the upgrade twice, **Then** the second run adds nothing and the compatible client reads the row.
- **Given** runtime credentials, **When** a schema change is attempted, **Then** PostgreSQL denies it.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-003](TASK-003-local-stack.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
