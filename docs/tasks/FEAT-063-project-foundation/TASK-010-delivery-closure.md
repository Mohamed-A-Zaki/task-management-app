# TASK-010: Audit manual delivery closure

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-009](TASK-009-durable-delivery.md)
- **Blocked by:** [TASK-009](TASK-009-durable-delivery.md) must be Done
- **Sources:** [PRD-393](../../prds/PRD-393-manual-delivery-closure.md), [PRD-388](../../prds/PRD-388-event-processing.md), [TDR-040](../../tdrs/TDR-040-database-roles.md), [TDR-044](../../tdrs/TDR-044-permissions.md), [TDR-055](../../tdrs/TDR-055-consumer-retries.md), [DB-027](../../DATABASE.md#db-027), [DB-028](../../DATABASE.md#db-028), [ARCH-047](../../ARCHITECTURE.md#arch-047), [ARCH-052](../../ARCHITECTURE.md#arch-052), event_deliveries, audit_logs, [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/src/entrypoints/, backend/src/common/outbox/, backend/src/common/audit/, backend/prisma/
- **Issue:** [#100](https://github.com/Mohamed-A-Zaki/task-management-app/issues/100)

## What
Close a failed consumer delivery through an authenticated administrative command.

**Out of scope:** Product administration screens.

## Why
[PRD-393](../../prds/PRD-393-manual-delivery-closure.md) requires this outcome. Operators need attributable evidence independent of event cleanup.

## How
Blocked: to be planned once [TASK-009](TASK-009-durable-delivery.md) reach Done.

## Acceptance criteria
- **Given** a permitted operator and reason, **When** closure commits, **Then** only the failed target stops retrying without recording success.
- **Given** workspace ownership alone, a forged actor or blank reason, **When** closure is requested, **Then** the command rejects it without mutation.
- **Given** a concurrent success or audit failure, **When** closure attempts to commit, **Then** no prior outcome is overwritten and no unaudited closure remains.
- **Given** a closed delivery, **When** event cleanup runs, **Then** operator, event, consumer, time and reason remain for one year without payloads.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-009](TASK-009-durable-delivery.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
