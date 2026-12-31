# TASK-003: Rehearse the local runtime stack

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-001](TASK-001-backend-bootstrap.md), [TASK-002](TASK-002-frontend-bootstrap.md)
- **Blocked by:** [TASK-001](TASK-001-backend-bootstrap.md), [TASK-002](TASK-002-frontend-bootstrap.md) must be Done
- **Sources:** [PRD-384](../../prds/PRD-384-local-readiness.md), [TDR-012](../../tdrs/TDR-012-project-layout.md), [TDR-013](../../tdrs/TDR-013-modular-monolith.md), [TDR-018](../../tdrs/TDR-018-redis-bullmq.md), [TDR-052](../../tdrs/TDR-052-secret-storage.md), [TDR-064](../../tdrs/TDR-064-environment-parity.md), [ARCH-048](../../ARCHITECTURE.md#arch-048), [ARCH-049](../../ARCHITECTURE.md#arch-049), [ARCH-056](../../ARCHITECTURE.md#arch-056), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** compose.yaml, compose.prod.yaml, backend/src/common/config/, backend/src/entrypoints/
- **Issue:** [#93](https://github.com/Mohamed-A-Zaki/task-management-app/issues/93)

## What
Run both applications with private data services under validated configuration.

**Out of scope:** Production deployment.

## Why
[PRD-384](../../prds/PRD-384-local-readiness.md) requires this outcome. Independent images alone cannot establish service connectivity.

## How
Blocked: to be planned once [TASK-001](TASK-001-backend-bootstrap.md), [TASK-002](TASK-002-frontend-bootstrap.md) reach Done.

## Acceptance criteria
- **Given** documented .env.example settings, **When** the production stack starts, **Then** the apps reach their intended services with separate runtime entry points.
- **Given** a missing required secret, **When** startup validates configuration, **Then** it fails without printing the value.
- **Given** an external client, **When** it tries direct database or Redis access, **Then** private services are unreachable.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-001](TASK-001-backend-bootstrap.md), [TASK-002](TASK-002-frontend-bootstrap.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
