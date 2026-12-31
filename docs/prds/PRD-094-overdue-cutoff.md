# PRD-094: Unfinished tasks become overdue only after their deadline

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-093](PRD-093-task-dates.md)

## Context
A date alone gives no explicit cutoff hour. A default field time could mark work late too early.

## Options offered and your choice
[ClickUp](https://help.clickup.com/hc/en-us/articles/6309610317975-Intro-to-due-dates) documents a default field time of 4 AM, without establishing it as the overdue cutoff. The [project brief](../../ref/BUSINESS.md) defines the cutoff and status exclusions. The user selected ClickUp as the reference for all features. Assumed default, confirmed by the user in the summary.

## Decision
A task with a due date becomes overdue only once its deadline has passed and its status is neither Done nor Closed. Without an explicit time the deadline is the end of the due day in the user's local time zone.

## Consequences
A date-only task stays on time throughout its due day.

## Acceptance criteria
- **Given** an active task due at noon, **When** you check at noon and again at 12:01 PM, **Then** only the second check shows overdue.
- **Given** an active task due today without a time, **When** you check at 11:59 PM and at local midnight, **Then** it first shows overdue at midnight.
- **Given** a Done or Closed task with a past deadline, **When** you check its overdue flag, **Then** it is clear.
- **Given** a task without a due date, **When** you check its overdue flag, **Then** it is clear.
