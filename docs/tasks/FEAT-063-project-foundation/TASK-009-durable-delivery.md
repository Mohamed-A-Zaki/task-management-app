# TASK-009: Process committed events once per consumer

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-004](TASK-004-database-baseline.md), [TASK-008](TASK-008-server-permissions.md)
- **Blocked by:** [TASK-004](TASK-004-database-baseline.md), [TASK-008](TASK-008-server-permissions.md) must be Done
- **Sources:** [PRD-388](../../prds/PRD-388-event-processing.md), [TDR-018](../../tdrs/TDR-018-redis-bullmq.md), [TDR-054](../../tdrs/TDR-054-transactional-outbox.md), [TDR-055](../../tdrs/TDR-055-consumer-retries.md), [DB-024](../../DATABASE.md#db-024), [DB-025](../../DATABASE.md#db-025), [DB-026](../../DATABASE.md#db-026), [DB-027](../../DATABASE.md#db-027), [ARCH-049](../../ARCHITECTURE.md#arch-049), [ARCH-052](../../ARCHITECTURE.md#arch-052), outbox_events, event_deliveries, event_consumptions, [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/src/common/outbox/, backend/src/common/queue/, backend/src/entrypoints/, backend/prisma/
- **Issue:** [#99](https://github.com/Mohamed-A-Zaki/task-management-app/issues/99)

## What
Relay durable per-consumer work through BullMQ.

**Out of scope:** Manual closure in [TASK-010](TASK-010-delivery-closure.md).

## Why
[PRD-388](../../prds/PRD-388-event-processing.md) requires this outcome. A worker interruption must not discard a committed event.

## How
Blocked: to be planned once [TASK-004](TASK-004-database-baseline.md), [TASK-008](TASK-008-server-permissions.md) reach Done.

## Acceptance criteria
- **Given** a business change, **When** the transaction rolls back, **Then** neither event nor delivery reaches a worker.
- **Given** a committed event, **When** the relay restarts after an outage, **Then** all required deliveries remain eligible.
- **Given** duplicate jobs, **When** two consumers process retries, **Then** each local effect commits once with its own receipt and success state.
- **Given** revoked access or exhausted retries, **When** a worker retries, **Then** no unauthorized effect occurs and exhausted work remains investigable.
- **Given** terminal deliveries, **When** cleanup runs before seven full days or while replay remains possible, **Then** events respect the terminal retention window and independent receipts survive replay risk.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-004](TASK-004-database-baseline.md), [TASK-008](TASK-008-server-permissions.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
