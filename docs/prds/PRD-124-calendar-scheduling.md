# PRD-124: Calendar moves reschedule the underlying task

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-021](../features/FEAT-021-calendar.md)
- **Related:** [PRD-093](PRD-093-task-dates.md), [PRD-094](PRD-094-overdue-cutoff.md)

## Context
People plan at different time scales. A change on the calendar must reach the task.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-021-calendar.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310085740183-Intro-to-Calendar-view) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Day, week and month views display accessible dated tasks. Dragging to a new date updates the task schedule while preserving valid date order. Calendar integration is covered by [FEAT-057](../features/FEAT-057-connected-tools.md).

## Consequences
Changing the displayed period alone leaves task dates unchanged.

## Acceptance criteria
- **Given** a dated task, **When** an editor drags it to tomorrow, **Then** the task reflects tomorrow's date.
- **Given** a month boundary, **When** the user switches to week view, **Then** the same scheduled work remains on its date.
- **Given** a viewer without edit access, **When** they drag an entry, **Then** no dates change.
