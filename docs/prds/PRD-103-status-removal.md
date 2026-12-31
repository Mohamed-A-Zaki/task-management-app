# PRD-103: Deleting an in-use status requires a replacement

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-013](../features/FEAT-013-status-workflows.md)
- **Related:** [PRD-086](PRD-086-status-inheritance.md), [PRD-098](PRD-098-status-groups.md), [PRD-099](PRD-099-closed-status.md)

## Context
A shared stage can still contain tasks when a team retires it. Those tasks need a valid destination before the stage disappears.

## Options offered and your choice
The [project brief](../../ref/BUSINESS.md) requires a replacement. The user approved preserving the original state on cancellation. Assumed default, confirmed by the user in the summary.

## Decision
An authorized user deleting a removable status used by tasks must select a different remaining status in the effective workflow. On confirmation all affected tasks take the replacement and the old status is removed. Cancelling leaves both the workflow and tasks unchanged.

## Consequences
Even one affected task requires a replacement. The required starting and closing statuses remain protected.

## Acceptance criteria
- **Given** several tasks in a removable stage, **When** you select a valid replacement and confirm deletion, **Then** the affected tasks move to the replacement and the old stage disappears.
- **Given** one task in the stage, **When** you try to delete it without a replacement, **Then** the stage and task status remain unchanged.
- **Given** a selected replacement, **When** you cancel before confirmation, **Then** the original stage and all task statuses remain unchanged.
