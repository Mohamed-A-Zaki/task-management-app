# PRD-164: Gantt distinguishes critical work from available slack

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-041](../features/FEAT-041-gantt-and-timeline.md)
- **Related:** [PRD-149](PRD-149-dependency-cycle.md)

## Context
A delay may or may not move the project end. Planners need to see the difference.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-041-gantt-and-timeline.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/40982447293207-How-to-use-Gantt-charts-for-project-planning) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Show the critical path through scheduled dependencies and the slack available before a task delays the projected finish. Recalculate after valid schedule changes.

## Consequences
Parallel branches may have different slack.

## Acceptance criteria
- **Given** parallel paths of five and three days with a common start and finish, **When** the schedule is calculated, **Then** the shorter branch has two days of slack.
- **Given** two equal longest branches, **When** the path is recalculated, **Then** both have zero slack.
- **Given** a dependency is removed, **When** the schedule updates, **Then** the removed link no longer constrains finish.
