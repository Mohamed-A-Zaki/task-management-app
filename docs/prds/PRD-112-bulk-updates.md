# PRD-112: Bulk edits preserve individual task rules

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-015](../features/FEAT-015-bulk-operations.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-091](PRD-091-assignee-count.md), [PRD-093](PRD-093-task-dates.md), [PRD-095](PRD-095-priority-levels.md), [PRD-101](PRD-101-status-transitions.md), [PRD-111](PRD-111-bulk-selection.md)

## Context
A repeated change should take one action. Different targets may have different permissions and workflows.

## Options offered and your choice
Approved under the user's standing instruction to follow [ClickUp Manage tasks with the Bulk Action Toolbar](https://help.clickup.com/hc/en-us/articles/6309768265495-Manage-tasks-with-the-Bulk-Action-Toolbar). No separate vote was taken.

## Decision
Users can update assignees, start dates, due dates, priorities and statuses across a selection. Each target retains its normal permissions, valid dates, assignment limits and available statuses. Actions incompatible with a mixed task and subtask selection are unavailable for that selection.

## Consequences
A batch cannot grant extra editing rights or introduce an invalid status.

## Acceptance criteria
- **Given** two editable tasks, **When** you set both to High priority, **Then** both show High and other fields remain unchanged.
- **Given** a task and subtask selected, **When** you inspect an action incompatible with that combination, **Then** the action is unavailable.
- **Given** a target without edit access, **When** you attempt a bulk priority change, **Then** that target remains unchanged.
