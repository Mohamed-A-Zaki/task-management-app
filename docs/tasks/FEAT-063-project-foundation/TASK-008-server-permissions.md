# TASK-008: Evaluate current grants

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-007](TASK-007-workspace-isolation.md)
- **Blocked by:** [TASK-007](TASK-007-workspace-isolation.md) must be Done
- **Sources:** [PRD-387](../../prds/PRD-387-server-permissions.md), [TDR-044](../../tdrs/TDR-044-permissions.md), [TDR-061](../../tdrs/TDR-061-permission-matrix.md), [DB-023](../../DATABASE.md#db-023), [ARCH-051](../../ARCHITECTURE.md#arch-051), workspaces, memberships, [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/src/modules/access/, backend/src/common/permissions/, backend/test/
- **Issue:** [#98](https://github.com/Mohamed-A-Zaki/task-management-app/issues/98)

## What
Evaluate live resource and action grants through pure server policies.

**Out of scope:** Room transport in [TASK-011](TASK-011-authorized-realtime.md).

## Why
[PRD-387](../../prds/PRD-387-server-permissions.md) requires this outcome. A previous allow decision cannot prove current authority.

## How
Blocked: to be planned once [TASK-007](TASK-007-workspace-isolation.md) reach Done.

## Acceptance criteria
- **Given** a current grant, **When** the matching action is requested, **Then** the policy allows only its authorized resource and scope.
- **Given** a revoked grant, **When** a direct request or queued operation repeats, **Then** the server denies it before effects.
- **Given** an unverified scope or missing grant, **When** the permission matrix runs, **Then** no default allow or cross-workspace access occurs.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-007](TASK-007-workspace-isolation.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
