# PRD-101: Task editors can select a status directly or advance to the next one

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-013](../features/FEAT-013-status-workflows.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-086](PRD-086-status-inheritance.md), [PRD-099](PRD-099-closed-status.md)

## Context
Some tasks move through every stage. Others skip stages or finish immediately.

## Options offered and your choice
[Use statuses on tasks](https://help.clickup.com/hc/en-us/articles/34958607300887-Use-statuses-on-tasks) describes the three actions. Assumed default, confirmed by the user in the summary.

## Decision
A user allowed to change a task's status can advance to the next status in order when one exists, select any status in the home List's effective set, or use Mark Complete to apply its Closed status.

## Consequences
Changing a task's status leaves the shared workflow unchanged.

## Acceptance criteria
- **Given** a task with a following stage, **When** you advance once, **Then** the next stage becomes current.
- **Given** a task with several stages remaining, **When** you select a nonadjacent available status, **Then** the selected status applies directly.
- **Given** a workflow with a renamed Closed status, **When** you use Mark Complete, **Then** the task enters that renamed status.
- **Given** a status absent from the home List's set, **When** you attempt to select it, **Then** the task's status remains unchanged.
