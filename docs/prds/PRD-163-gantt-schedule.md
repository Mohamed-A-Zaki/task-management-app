# PRD-163: Gantt edits preserve dependency order and date validity

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-041](../features/FEAT-041-gantt-and-timeline.md)
- **Related:** [PRD-093](PRD-093-task-dates.md), [PRD-149](PRD-149-dependency-cycle.md)

## Context
Projects span linked dates. A change can affect downstream work.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-041-gantt-and-timeline.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/40982447293207-How-to-use-Gantt-charts-for-project-planning) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Gantt supports dragging bars, changing duration and drawing valid dependencies. When rescheduling affects dependents, offer to shift them. Timeline displays accessible work across dates.

## Consequences
Declining the offer leaves dependent dates unchanged.

## Acceptance criteria
- **Given** an editable task, **When** its bar is extended, **Then** the due date changes.
- **Given** a linked chain, **When** the editor declines dependent rescheduling, **Then** only the original dates change.
- **Given** a proposed circular dependency, **When** the editor draws the link, **Then** the cycle is rejected.
