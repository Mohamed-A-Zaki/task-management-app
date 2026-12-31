# PRD-308: The home List supplies inherited task rights

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-055](PRD-055-public-inheritance.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-059](PRD-059-hidden-items.md), supersedes [PRD-060](PRD-060-primary-list-access.md) for R1

## Context
The home List provides the task’s inherited permission. A task may also have an explicit grant.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Only the home List supplies inherited List permissions. Resolve an explicit task grant under [PRD-057](PRD-057-permission-precedence.md) within applicable role and subtree restrictions.

## Consequences
A direct task share can work without opening its parent List.

## Acceptance criteria
- **Given** a valid direct comment grant without primary List access, **When** the user follows the task link, **Then** comment applies without opening the parent.
- **Given** home view only, **When** the reader opens the task, **Then** editing is unavailable.
- **Given** no share or inheritance, **When** a task link is opened, **Then** the item appears missing.
