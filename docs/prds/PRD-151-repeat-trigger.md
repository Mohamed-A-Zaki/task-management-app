# PRD-151: Only one repeat is created per occurrence

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-034](../features/FEAT-034-recurrence.md)
- **Related:** [PRD-099](PRD-099-closed-status.md)

## Context
Schedules and completion events can overlap. Reprocessing a trigger must not duplicate work.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-034-recurrence.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6309885016471-Use-recurring-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Daily, weekly, monthly, yearly and custom patterns allow a schedule trigger or a closure trigger. Create one new task per eligible occurrence using the chosen trigger.

## Consequences
Closing a schedule-based task early does not create an extra copy.

## Acceptance criteria
- **Given** a weekly schedule, **When** the due occurrence arrives, **Then** one task is created.
- **Given** closure mode, **When** the current task closes, **Then** one successor appears.
- **Given** the same occurrence is processed again, **When** the run finishes, **Then** no duplicate appears.
