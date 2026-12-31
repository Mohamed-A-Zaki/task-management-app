# TASK-006: Protect HTTP entry points

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** High
- **Depends on:** [TASK-005](TASK-005-session-store.md)
- **Blocked by:** [TASK-005](TASK-005-session-store.md) must be Done
- **Sources:** [PRD-385](../../prds/PRD-385-protected-access.md), [TDR-007](../../tdrs/TDR-007-route-guards.md), [TDR-045](../../tdrs/TDR-045-redis-limits.md), [TDR-047](../../tdrs/TDR-047-csrf-sessions.md), [TDR-048](../../tdrs/TDR-048-cookie-lax.md), [TDR-050](../../tdrs/TDR-050-content-security-policy.md), [TDR-051](../../tdrs/TDR-051-asvs-level-two.md), [ARCH-051](../../ARCHITECTURE.md#arch-051), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** backend/src/common/, backend/src/modules/identity/, backend/test/
- **Issue:** [#96](https://github.com/Mohamed-A-Zaki/task-management-app/issues/96)

## What
Apply authentication, CSRF, header and rate controls at HTTP boundaries.

**Out of scope:** Product-specific login flows.

## Why
[PRD-385](../../prds/PRD-385-protected-access.md) requires this outcome. Public exceptions must not expose restricted operations.

## How
Blocked: to be planned once [TASK-005](TASK-005-session-store.md) reach Done.

## Acceptance criteria
- **Given** a valid session and CSRF proof, **When** an allowed mutation arrives, **Then** the request passes with the approved security headers.
- **Given** a restricted or missing session, **When** a disallowed action is requested, **Then** access is denied while explicit public flows remain reachable.
- **Given** a missing CSRF proof, **When** a protected mutation arrives, **Then** no write occurs.
- **Given** requests across instances, **When** the approved limit is exceeded, **Then** the shared limiter rejects excess traffic.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable High checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded, including sdd-qa and sdd-reviewer findings.

## Blockers
[TASK-005](TASK-005-session-store.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
