# PRD-131: My Work collects personal commitments

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-025](../features/FEAT-025-my-work.md)
- **Related:** [PRD-094](PRD-094-overdue-cutoff.md), [PRD-115](PRD-115-assigned-comments.md)

## Context
Work is spread across Lists. People need a personal starting point.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-025-my-work.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/18944788880791-My-Tasks-page-formerly-Home) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Show accessible assigned tasks in overdue, today and upcoming groups using local dates, plus assigned comments, favorites and recent items.

## Consequences
Personal shortcuts cannot restore lost access.

## Acceptance criteria
- **Given** a task due tomorrow, **When** its assignee opens My Work, **Then** it appears under upcoming.
- **Given** a due date becomes today, **When** the view refreshes, **Then** the task moves to today.
- **Given** a private favorite loses access, **When** its former reader opens Home, **Then** no private details appear.
