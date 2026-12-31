# PRD-061: Full access permits scoped sharing with people or teams

- **Status:** Superseded by [PRD-309](PRD-309-r1-sharing-authority.md)
- **Release successors:** R1 [PRD-309](PRD-309-r1-sharing-authority.md), R2 [PRD-354](PRD-354-r2-guest-permissions-and-seat-checks-follow-the-commercial.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-062](PRD-062-access-sources.md), [PRD-063](PRD-063-guest-sharing-limits.md)

## Context
Teams collaborate on both private and public work. Sharing must preserve the recipient's existing role restrictions.

## Options offered and your choice
The user adopted [ClickUp sharing behavior](https://help.clickup.com/hc/en-us/articles/6309266954263-Share-Spaces-Folders-Subfolders-Lists-and-tasks) within the [product rules](../../ref/BUSINESS.md).

## Decision
A user with full permission may share a public or private item with an individual or team and select an access level subject to recipient role and plan limits.

## Consequences
Team grants are evaluated per recipient. They cannot lift guest restrictions or disclose unrelated work.

## Acceptance criteria
- **Given** a user with full access to a private task, **When** they share it with a person at comment level, **Then** that person can comment without gaining parent access.
- **Given** a public item and an eligible team, **When** an authorized user shares the item with the team, **Then** the grant participates in each member's access calculation.
- **Given** a user with edit but not full access, **When** they try to share, **Then** no grant is created.
