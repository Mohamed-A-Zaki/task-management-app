# PRD-111: Bulk actions apply to up to 500 selected items

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-015](../features/FEAT-015-bulk-operations.md)
- **Related:** [PRD-104](PRD-104-subtask-fields.md)

## Context
Users often update only part of a List. The [project brief](../../ref/BUSINESS.md) limits each batch to 500 tasks.

## Options offered and your choice
Approved under the user's standing instruction to follow [ClickUp Manage tasks with the Bulk Action Toolbar](https://help.clickup.com/hc/en-us/articles/6309768265495-Manage-tasks-with-the-Bulk-Action-Toolbar). No separate vote was taken.

## Decision
Users can select tasks and subtasks in List view and remove items from the selection. Each selected task or subtask counts once toward the 500-item maximum. A larger selection cannot run as one operation.

## Consequences
Only selected items are targets. An oversized operation cannot silently process a subset.

## Acceptance criteria
- **Given** three selected tasks, **When** you deselect one and apply a priority, **Then** only the two remaining targets change.
- **Given** 500 eligible selected items, **When** you apply a valid change, **Then** all 500 are processed.
- **Given** 501 items, **When** you attempt a single bulk update, **Then** no oversized operation runs.
