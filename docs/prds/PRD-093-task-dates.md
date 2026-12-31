# PRD-093: Optional task dates must form a valid interval

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-333](PRD-333-r1-creation-validation.md), [PRD-094](PRD-094-overdue-cutoff.md)

## Context
Work can have a deadline before a start is known. When both dates exist their order matters.

## Options offered and your choice
[ClickUp](https://help.clickup.com/hc/en-us/articles/7255467688855-Intro-to-start-and-due-dates) documents optional times. The [project brief](../../ref/BUSINESS.md) requires chronological order. The user selected ClickUp as the reference for all features. Assumed default, confirmed by the user in the summary.

## Decision
Start and due dates are independently optional. Either can include a time. A due date cannot precede the start date, including times when both are specified.

## Consequences
A task may start and finish at the same instant.

## Acceptance criteria
- **Given** an unscheduled task, **When** you set only a due date without a time, **Then** the date saves without requiring a start.
- **Given** identical start and due times on the same day, **When** you save the dates, **Then** both are accepted.
- **Given** a start at 10 AM, **When** you set the deadline to 9 AM on the same day, **Then** the invalid interval is rejected.
