# PRD-153: Additional Lists display the same task under its primary rules

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-035](../features/FEAT-035-multiple-lists.md)
- **Related:** [PRD-308](PRD-308-r1-primary-list-access.md), [PRD-086](PRD-086-status-inheritance.md), [PRD-102](PRD-102-move-status-mapping.md), [PRD-353](PRD-353-r2-secondary-placements-never-expand-the-home-audience.md)

## Context
Teams can track shared work in different Lists. Duplicating tasks creates conflicting changes.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-035-multiple-lists.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6309958824727-Tasks-in-Multiple-Lists) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
A task has exactly one primary List. With multiple Lists enabled, additional Lists show the same identity, values and primary workflow. Only the primary List supplies inherited permissions. Removing a secondary placement does not delete the task.

## Consequences
Adding a placement differs from moving the primary task.

## Acceptance criteria
- **Given** two placements, **When** a permitted title edit is saved, **Then** both show the new title.
- **Given** a different secondary workflow, **When** the status picker opens, **Then** only primary statuses are offered.
- **Given** secondary List access alone, **When** a private task is requested, **Then** no task details appear.
