# PRD-264: Timeline and Gantt enforce the same schedule integrity

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-041](../features/FEAT-041-gantt-and-timeline.md)
- **Related:** [PRD-093](PRD-093-task-dates.md), [PRD-163](PRD-163-gantt-schedule.md), [PRD-164](PRD-164-critical-path.md), [PRD-238](PRD-238-calendar-drag.md)

## Context
A date shift can cross weekends and change dependent tasks. Planners need predictable units.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/40982447293207-How-to-use-Gantt-charts-for-project-planning). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Timeline groups readable bars by assignee, status or List. Drag shifts the full span and resize changes one end subject to date validation. Use calendar days including weekends. Render a milestone as one dated point. Keep unscheduled work in a separate tray outside path calculations. Preview dependent shifts and require all affected edit rights for a combined move. Declining shifts applies only the authorized original change.

## Consequences
No partial dependent chain is rewritten.

## Acceptance criteria
- **Given** a Friday task shifts two calendar days, **When** the move is saved, **Then** the start falls on Sunday.
- **Given** a milestone is dragged, **When** the new date is accepted, **Then** it remains one point.
- **Given** one dependent cannot be edited, **When** the combined shift is confirmed, **Then** the combined change is rejected without exposing the hidden task.
