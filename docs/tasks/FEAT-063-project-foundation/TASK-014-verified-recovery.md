# TASK-014: Restore protected backups

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-004](TASK-004-database-baseline.md), [TASK-010](TASK-010-delivery-closure.md), [TASK-013](TASK-013-operational-alerts.md)
- **Blocked by:** [TASK-004](TASK-004-database-baseline.md), [TASK-010](TASK-010-delivery-closure.md), [TASK-013](TASK-013-operational-alerts.md) must be Done
- **Sources:** [PRD-391](../../prds/PRD-391-verified-recovery.md), [TDR-053](../../tdrs/TDR-053-encryption-boundaries.md), [TDR-068](../../tdrs/TDR-068-backup-recovery.md), [ARCH-056](../../ARCHITECTURE.md#arch-056), [DB-026](../../DATABASE.md#db-026), [DB-028](../../DATABASE.md#db-028), event_consumptions, audit_logs, [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** deploy/, compose.prod.yaml, backend/test/
- **Issue:** [#104](https://github.com/Mohamed-A-Zaki/task-management-app/issues/104)

## What
Demonstrate isolated recovery of PostgreSQL data and files.

**Out of scope:** Live production restores.

## Why
[PRD-391](../../prds/PRD-391-verified-recovery.md) requires this outcome. A backup job alone cannot prove recoverability.

## How
Blocked: to be planned once [TASK-004](TASK-004-database-baseline.md), [TASK-010](TASK-010-delivery-closure.md), [TASK-013](TASK-013-operational-alerts.md) reach Done.

## Acceptance criteria
- **Given** daily encrypted off-host pgBackRest backups, continuous WAL and separate file backups, **When** a monthly rehearsal restores an isolated copy, **Then** measured loss stays within five minutes and recovery within four hours.
- **Given** restored tenant data and receipts, **When** access and replay checks run, **Then** foreign reads fail and completed effects remain unique with audit evidence intact.
- **Given** invalid keys or corrupt archives, **When** restoration runs, **Then** it fails visibly without replacing valid data or leaking secrets.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-004](TASK-004-database-baseline.md), [TASK-010](TASK-010-delivery-closure.md), [TASK-013](TASK-013-operational-alerts.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
