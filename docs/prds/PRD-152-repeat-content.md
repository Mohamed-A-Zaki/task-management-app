# PRD-152: Repeated tasks start with fresh checklist progress

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-034](../features/FEAT-034-recurrence.md)
- **Related:** [PRD-104](PRD-104-subtask-fields.md), [PRD-109](PRD-109-checklist-progress.md)

## Context
Repeated work needs its original structure. Historical completion belongs to the previous occurrence.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-034-recurrence.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6309885016471-Use-recurring-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Copy assignees, subtasks and checklists into the new task under current access rules. Start every copied checklist item unchecked without modifying the original.

## Consequences
Completing the new occurrence cannot rewrite the previous one.

## Acceptance criteria
- **Given** an assigned task with subtasks, **When** it repeats, **Then** eligible assignees and child work are copied.
- **Given** all old items checked, **When** a copy opens, **Then** every copied item is unchecked.
- **Given** a copy is edited, **When** the source is reopened, **Then** its prior progress is intact.
