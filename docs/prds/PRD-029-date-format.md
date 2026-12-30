# PRD-029: Users choose the order of date components

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-023](PRD-023-interface-language.md), [PRD-026](PRD-026-personal-timezone.md), [PRD-028](PRD-028-clock-format.md)

## Context
Numeric dates are ambiguous across regions. A personal format makes the intended date clear.

## Options offered and your choice
The user adopted the documented [ClickUp personal settings](https://help.clickup.com/hc/en-us/articles/6311968998167-My-Settings) and confirmed this behavior in the summary.

## Decision
The available formats are DD/MM/YYYY, MM/DD/YYYY and YYYY/MM/DD with two-digit days and months and a four-digit year.

## Consequences
Formatting does not alter the calendar date.

## Acceptance criteria
- **Given** 15 January 2026, **When** day-first is selected, **Then** the date reads 15/01/2026.
- **Given** 15 January 2026, **When** month-first is selected, **Then** the date reads 01/15/2026.
- **Given** 29 February 2028, **When** year-first is selected, **Then** the date reads 2028/02/29 without changing the deadline.
