# PRD-310: Guest grants stop at eligible shared locations

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-048](PRD-048-team-membership.md), [PRD-054](PRD-054-permission-levels.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-309](PRD-309-r1-sharing-authority.md), [PRD-331](PRD-331-r1-guest-boundaries.md), supersedes [PRD-063](PRD-063-guest-sharing-limits.md) for R1

## Context
Guest access is limited to named items. A Subfolder needs an explicit eligibility rule.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Guests can receive scoped access to Folders including Subfolders, Lists and tasks. Team grants never expose a Space or member directory.

## Consequences
Adding a Guest to a Team never opens the whole Space.

## Acceptance criteria
- **Given** a Guest in a team with Space access, **When** they request the Space or directory, **Then** neither is available.
- **Given** a shared Subfolder, **When** a Guest opens it, **Then** only its accessible content appears.
- **Given** a Guest receives a List grant, **When** they request its unshared parent, **Then** no parent access is granted.
