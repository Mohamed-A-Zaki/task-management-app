# PRD-385: Require valid authentication for protected access

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-004](PRD-004-email-verification.md), [PRD-011](PRD-011-session-duration.md), [PRD-387](PRD-387-server-permissions.md)

## Context
Protected resources must stay private across entry points. See [foundation requirements, sections 9 and 10](../../ref/TECHNICAL.md).

## Options offered and your choice
The owner chose A for the nine R1 foundation requirements.

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | Approve and record all nine requirements | Yes | Yes |
| B | Revise the list | No | No |
| C | Not decided yet | No | No |

## Decision
Require valid authentication before granting protected access. Restricted sessions may perform only their permitted actions.

## Consequences
Explicitly public flows remain available under their own rules.

## Acceptance criteria
- **Given** A signed-in user has permission, **When** they request protected content, **Then** access succeeds.
- **Given** A user is awaiting email verification, **When** they request a workspace directly, **Then** access is denied while verification remains available.
- **Given** A session has been revoked, **When** the caller reuses it, **Then** no protected data or action is available.
