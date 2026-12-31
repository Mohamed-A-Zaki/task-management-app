# TASK-007: Enforce workspace isolation

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-005](TASK-005-session-store.md)
- **Blocked by:** [TASK-005](TASK-005-session-store.md) must be Done
- **Sources:** [PRD-386](../../prds/PRD-386-workspace-isolation.md), [TDR-034](../../tdrs/TDR-034-workspace-rls.md), [TDR-037](../../tdrs/TDR-037-tenant-foreign-keys.md), [TDR-038](../../tdrs/TDR-038-tenant-transactions.md), [TDR-039](../../tdrs/TDR-039-membership-context.md), [TDR-040](../../tdrs/TDR-040-database-roles.md), [TDR-061](../../tdrs/TDR-061-permission-matrix.md), [DB-023](../../DATABASE.md#db-023), [ARCH-050](../../ARCHITECTURE.md#arch-050), workspaces, memberships, [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/src/common/tenancy/, backend/src/modules/workspaces/, backend/prisma/, backend/test/
- **Issue:** [#97](https://github.com/Mohamed-A-Zaki/task-management-app/issues/97)

## What
Bind each tenant operation to one verified transaction context.

**Out of scope:** Grant evaluation in [TASK-008](TASK-008-server-permissions.md).

## Why
[PRD-386](../../prds/PRD-386-workspace-isolation.md) requires this outcome. A pooled connection could otherwise leak another tenant's data.

## How
Blocked: to be planned once [TASK-005](TASK-005-session-store.md) reach Done.

## Acceptance criteria
- **Given** a member, **When** withTenant verifies membership before setting workspace context, **Then** the same transaction client reads only that workspace.
- **Given** a foreign workspace or mismatched parent, **When** a runtime role attempts a read or write, **Then** RLS and scoped constraints prevent disclosure or mutation.
- **Given** a reused connection after rollback, **When** the next caller switches scope, **Then** no context survives and membership is rechecked.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-005](TASK-005-session-store.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
