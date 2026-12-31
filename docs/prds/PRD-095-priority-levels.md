# PRD-095: A task has at most one of four priority levels

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-333](PRD-333-r1-creation-validation.md)

## Context
Teams need a consistent ranking. Unranked work must remain distinguishable from normal priority.

## Options offered and your choice
[ClickUp](https://help.clickup.com/hc/en-us/articles/6304483666199-Set-task-Priorities) documents this behavior. The user selected ClickUp as the reference for all features. Assumed default, confirmed by the user in the summary.

## Decision
A task can have no priority or one of Urgent, High, Normal and Low, in descending order.

## Consequences
Clearing priority leaves the task unranked.

## Acceptance criteria
- **Given** an unranked task, **When** you set Normal, **Then** Normal is displayed.
- **Given** a Low priority task, **When** you select Urgent, **Then** Urgent replaces Low.
- **Given** a ranked task, **When** you clear priority, **Then** no priority is shown.
