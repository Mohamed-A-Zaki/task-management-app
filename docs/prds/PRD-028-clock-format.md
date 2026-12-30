# PRD-028: Users choose a 12-hour or 24-hour clock

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-026](PRD-026-personal-timezone.md), [PRD-029](PRD-029-date-format.md)

## Context
Readers recognize different clock conventions. Times must remain consistent across task dates and time entries.

## Options offered and your choice
The user adopted the documented [ClickUp personal settings](https://help.clickup.com/hc/en-us/articles/6311968998167-My-Settings) and confirmed this behavior in the summary.

## Decision
Each user can display timestamps in 12-hour format with AM or PM or in 24-hour format.

## Consequences
Changing the display does not reschedule work.

## Acceptance criteria
- **Given** a local time of 15:45, **When** 12-hour format is chosen, **Then** the time reads 3:45 PM.
- **Given** local midnight and noon, **When** 12-hour format is chosen, **Then** they read 12:00 AM and 12:00 PM respectively.
- **Given** a midnight deadline, **When** 24-hour format is chosen, **Then** it reads 00:00 on the same date.
