# TASK-005: Persist revocable sessions

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-004](TASK-004-database-baseline.md)
- **Blocked by:** [TASK-004](TASK-004-database-baseline.md) must be Done
- **Sources:** [PRD-385](../../prds/PRD-385-protected-access.md), [TDR-005](../../tdrs/TDR-005-server-sessions.md), [TDR-006](../../tdrs/TDR-006-session-store.md), [TDR-009](../../tdrs/TDR-009-session-cookie.md), [TDR-048](../../tdrs/TDR-048-cookie-lax.md), [TDR-071](../../tdrs/TDR-071-prisma-session-store.md), [TDR-072](../../tdrs/TDR-072-persistent-cookie.md), [DB-020](../../DATABASE.md#db-020), [DB-022](../../DATABASE.md#db-022), [ARCH-050](../../ARCHITECTURE.md#arch-050), users, sessions, [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/src/modules/identity/, backend/prisma/, backend/test/
- **Issue:** [#95](https://github.com/Mohamed-A-Zaki/task-management-app/issues/95)

## What
Persist authenticated sessions through the Prisma express-session adapter.

**Out of scope:** Registration and sign-in screens.

## Why
[PRD-385](../../prds/PRD-385-protected-access.md) requires this outcome. A stale writer could otherwise restore revoked access.

## How
Blocked: to be planned once [TASK-004](TASK-004-database-baseline.md) reach Done.

## Acceptance criteria
- **Given** two instances, **When** a late save or touch races sign-out or password reset, **Then** replay fails on both instances and no raw identifier appears in storage or logs.
- **Given** an active session, **When** the browser renews its cookie, **Then** Secure HttpOnly SameSite=Lax applies for at most 400 days per renewal and pre-auth state stays separate.
- **Given** a retained credential, **When** the server restarts after prolonged inactivity, **Then** age alone does not revoke the session.
- **Given** a lost or invalid cookie, **When** a protected request arrives, **Then** fresh authentication is required.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-004](TASK-004-database-baseline.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
