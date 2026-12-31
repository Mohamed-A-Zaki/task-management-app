# TASK-015: Verify readiness and rollback

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-001](TASK-001-backend-bootstrap.md), [TASK-002](TASK-002-frontend-bootstrap.md), [TASK-003](TASK-003-local-stack.md), [TASK-004](TASK-004-database-baseline.md), [TASK-005](TASK-005-session-store.md), [TASK-006](TASK-006-request-security.md), [TASK-007](TASK-007-workspace-isolation.md), [TASK-008](TASK-008-server-permissions.md), [TASK-009](TASK-009-durable-delivery.md), [TASK-010](TASK-010-delivery-closure.md), [TASK-011](TASK-011-authorized-realtime.md), [TASK-012](TASK-012-localized-controls.md), [TASK-013](TASK-013-operational-alerts.md), [TASK-014](TASK-014-verified-recovery.md)
- **Blocked by:** [TASK-001](TASK-001-backend-bootstrap.md), [TASK-002](TASK-002-frontend-bootstrap.md), [TASK-003](TASK-003-local-stack.md), [TASK-004](TASK-004-database-baseline.md), [TASK-005](TASK-005-session-store.md), [TASK-006](TASK-006-request-security.md), [TASK-007](TASK-007-workspace-isolation.md), [TASK-008](TASK-008-server-permissions.md), [TASK-009](TASK-009-durable-delivery.md), [TASK-010](TASK-010-delivery-closure.md), [TASK-011](TASK-011-authorized-realtime.md), [TASK-012](TASK-012-localized-controls.md), [TASK-013](TASK-013-operational-alerts.md), [TASK-014](TASK-014-verified-recovery.md) must be Done
- **Sources:** [PRD-384](../../prds/PRD-384-local-readiness.md), [PRD-392](../../prds/PRD-392-verified-rollback.md), [TDR-042](../../tdrs/TDR-042-expand-contract.md), [TDR-043](../../tdrs/TDR-043-migration-deploy.md), [TDR-062](../../tdrs/TDR-062-load-tests.md), [TDR-063](../../tdrs/TDR-063-delivery-pipelines.md), [TDR-064](../../tdrs/TDR-064-environment-parity.md), [TDR-068](../../tdrs/TDR-068-backup-recovery.md), [TDR-073](../../tdrs/TDR-073-quality-commands.md), [ARCH-055](../../ARCHITECTURE.md#arch-055), [ARCH-056](../../ARCHITECTURE.md#arch-056), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** deploy/, compose.prod.yaml, backend/test/, frontend/e2e/
- **Issue:** [#105](https://github.com/Mohamed-A-Zaki/task-management-app/issues/105)

## What
Prove local foundation readiness across a compatible image rollback.

**Out of scope:** Deployment or product implementation.

## Why
[PRD-384](../../prds/PRD-384-local-readiness.md) requires this outcome. Restarting containers cannot demonstrate data compatibility.

## How
Blocked: to be planned once [TASK-001](TASK-001-backend-bootstrap.md), [TASK-002](TASK-002-frontend-bootstrap.md), [TASK-003](TASK-003-local-stack.md), [TASK-004](TASK-004-database-baseline.md), [TASK-005](TASK-005-session-store.md), [TASK-006](TASK-006-request-security.md), [TASK-007](TASK-007-workspace-isolation.md), [TASK-008](TASK-008-server-permissions.md), [TASK-009](TASK-009-durable-delivery.md), [TASK-010](TASK-010-delivery-closure.md), [TASK-011](TASK-011-authorized-realtime.md), [TASK-012](TASK-012-localized-controls.md), [TASK-013](TASK-013-operational-alerts.md), [TASK-014](TASK-014-verified-recovery.md) reach Done.

## Acceptance criteria
- **Given** production configuration, **When** the integrated rehearsal runs, **Then** both builds, bilingual controls, headers, limits, alerts and restoration have reproducible evidence.
- **Given** committed scoped changes, **When** the previous compatible images start against the upgraded schema, **Then** authorized data and delivery evidence survive while foreign access fails.
- **Given** a failed scan, missing test evidence or incompatible rollback, **When** readiness is evaluated, **Then** the gate stays closed with the failure recorded in the runbook.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-001](TASK-001-backend-bootstrap.md), [TASK-002](TASK-002-frontend-bootstrap.md), [TASK-003](TASK-003-local-stack.md), [TASK-004](TASK-004-database-baseline.md), [TASK-005](TASK-005-session-store.md), [TASK-006](TASK-006-request-security.md), [TASK-007](TASK-007-workspace-isolation.md), [TASK-008](TASK-008-server-permissions.md), [TASK-009](TASK-009-durable-delivery.md), [TASK-010](TASK-010-delivery-closure.md), [TASK-011](TASK-011-authorized-realtime.md), [TASK-012](TASK-012-localized-controls.md), [TASK-013](TASK-013-operational-alerts.md), [TASK-014](TASK-014-verified-recovery.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
