# PRD-309: Full item rights permit scoped named sharing

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-062](PRD-062-access-sources.md), [PRD-310](PRD-310-r1-guest-sharing-limits.md), [PRD-327](PRD-327-r1-scoped-invitations.md), supersedes [PRD-061](PRD-061-sharing-authority.md) for R1

## Context
Teams collaborate on both private and public work. Sharing must preserve the recipient's existing role restrictions.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
A user with full permission can share an eligible item with a person or Team at a level allowed by the recipient role and private boundaries. External invitations require separate authority.

## Consequences
Changing a grant leaves the recipient's Workspace role unchanged.

## Acceptance criteria
- **Given** a user with full access to a private task, **When** they share it with a person at comment level, **Then** that person can comment without gaining parent access.
- **Given** a public item and an eligible team, **When** an authorized user shares the item with the team, **Then** the grant participates in each member's access calculation.
- **Given** a user with edit but not full access, **When** they try to share, **Then** no grant is created.
