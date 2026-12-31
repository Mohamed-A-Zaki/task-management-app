# PRD-099: Each workflow has one customizable Closed status

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-013](../features/FEAT-013-status-workflows.md)
- **Related:** [PRD-086](PRD-086-status-inheritance.md), [PRD-098](PRD-098-status-groups.md), [PRD-103](PRD-103-status-removal.md)

## Context
Teams use different names for completed work. The completion action needs one unambiguous destination.

## Options offered and your choice
[Manage task statuses](https://help.clickup.com/hc/en-us/articles/6309452618647-Manage-task-statuses) defines the single Closed status and its customization options. Assumed default, confirmed by the user in the summary.

## Decision
Every status set has exactly one status in the Closed group. Its default name is Complete. A user authorized under [PRD-086](PRD-086-status-inheritance.md) can rename it or change its color, but cannot remove it or add another Closed status.

## Consequences
A change in name or color preserves the meaning of existing closed tasks.

## Acceptance criteria
- **Given** a new default workflow, **When** you inspect the Closed group, **Then** Complete is its only status.
- **Given** a closed task with full permission on its List, **When** you rename the List's custom Closed status and change its color, **Then** the task remains closed with the updated name and color.
- **Given** one Closed status, **When** you attempt to add a second or remove the only one, **Then** the original Closed status remains the only one.
