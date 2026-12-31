# PRD-102: Moving work across different workflows requires a destination mapping

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-013](../features/FEAT-013-status-workflows.md)
- **Related:** [PRD-086](PRD-086-status-inheritance.md), [PRD-098](PRD-098-status-groups.md), [PRD-101](PRD-101-status-transitions.md)

## Context
A destination List may use different stages from the source. A task and its subtasks may also be at different stages.

## Options offered and your choice
The [project brief](../../ref/BUSINESS.md) requires mapping. [Move tasks between Lists](https://help.clickup.com/hc/en-us/articles/6329600534935-Move-tasks-between-Lists) describes both choices. Assumed default, confirmed by the user in the summary.

## Decision
When moving a task between Lists with different status sets, the user must map each distinct status used by the task and its subtasks to a destination status or choose a single destination status for all of them. The move requires a complete, valid mapping.

## Consequences
The destination workflow stays intact. Every moved item has a status the destination supports.

## Acceptance criteria
- **Given** a task and two subtasks using two distinct statuses, **When** you map both statuses and confirm, **Then** each item receives the destination status mapped from its previous status.
- **Given** a task and subtasks in different stages, **When** you choose one destination status for all and confirm, **Then** all moved items receive that status.
- **Given** a required mapping missing or invalid, **When** you attempt to complete the move, **Then** the source location and original statuses remain unchanged.
