# TASK-011: Authorize realtime delivery

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-008](TASK-008-server-permissions.md), [TASK-009](TASK-009-durable-delivery.md)
- **Blocked by:** [TASK-008](TASK-008-server-permissions.md), [TASK-009](TASK-009-durable-delivery.md) must be Done
- **Sources:** [PRD-387](../../prds/PRD-387-server-permissions.md), [PRD-385](../../prds/PRD-385-protected-access.md), [TDR-056](../../tdrs/TDR-056-realtime-gateway.md), [TDR-061](../../tdrs/TDR-061-permission-matrix.md), [ARCH-049](../../ARCHITECTURE.md#arch-049), [ARCH-051](../../ARCHITECTURE.md#arch-051), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/src/entrypoints/, backend/src/common/realtime/, backend/test/
- **Issue:** [#101](https://github.com/Mohamed-A-Zaki/task-management-app/issues/101)

## What
Serve authorized Socket.IO rooms through a separate Redis-backed gateway.

**Out of scope:** Product notifications.

## Why
[PRD-387](../../prds/PRD-387-server-permissions.md) requires this outcome. A room join alone cannot protect future messages.

## How
Blocked: to be planned once [TASK-008](TASK-008-server-permissions.md), [TASK-009](TASK-009-durable-delivery.md) reach Done.

## Acceptance criteria
- **Given** an authorized member, **When** two gateway instances relay a scoped event, **Then** only eligible recipients receive it.
- **Given** a revoked grant or session, **When** a live event arrives, **Then** delivery stops before content is exposed.
- **Given** a reconnect with stale room state, **When** resynchronization runs, **Then** current grants determine subscriptions and visible data.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-008](TASK-008-server-permissions.md), [TASK-009](TASK-009-durable-delivery.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
