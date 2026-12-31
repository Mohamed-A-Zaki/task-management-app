# TASK-013: Detect runtime failures safely

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-003](TASK-003-local-stack.md), [TASK-009](TASK-009-durable-delivery.md), [TASK-011](TASK-011-authorized-realtime.md)
- **Blocked by:** [TASK-003](TASK-003-local-stack.md), [TASK-009](TASK-009-durable-delivery.md), [TASK-011](TASK-011-authorized-realtime.md) must be Done
- **Sources:** [PRD-390](../../prds/PRD-390-operational-alerts.md), [TDR-052](../../tdrs/TDR-052-secret-storage.md), [TDR-067](../../tdrs/TDR-067-observability.md), [ARCH-053](../../ARCHITECTURE.md#arch-053), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/src/common/logging/, backend/src/common/errors/, backend/src/entrypoints/, deploy/
- **Issue:** [#103](https://github.com/Mohamed-A-Zaki/task-management-app/issues/103)

## What
Report actionable failures through redacted telemetry.

**Out of scope:** Delivery closure audit records.

## Why
[PRD-390](../../prds/PRD-390-operational-alerts.md) requires this outcome. Silent failures prolong outages and raw diagnostics can leak credentials.

## How
Blocked: to be planned once [TASK-003](TASK-003-local-stack.md), [TASK-009](TASK-009-durable-delivery.md), [TASK-011](TASK-011-authorized-realtime.md) reach Done.

## Acceptance criteria
- **Given** API, worker and gateway traffic, **When** an error occurs, **Then** pino, OpenTelemetry and Sentry provide correlated evidence without credentials or private payloads.
- **Given** service loss, resource pressure or exhausted work, **When** a controlled failure occurs, **Then** an actionable alert reaches the configured operator channel.
- **Given** an unauthorized caller, **When** diagnostic details are requested, **Then** no protected trace or sensitive configuration is returned.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-003](TASK-003-local-stack.md), [TASK-009](TASK-009-durable-delivery.md), [TASK-011](TASK-011-authorized-realtime.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
