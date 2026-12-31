# PRD-108: Checklist items support five levels of indentation

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-105](PRD-105-subtask-depth.md), [PRD-107](PRD-107-checklist-limits.md)

## Context
A checklist may group related steps under a heading. Its structure is independent of subtask settings.

## Options offered and your choice
Approved under the user's standing instruction to follow [ClickUp Use task checklists](https://help.clickup.com/hc/en-us/articles/6309942197783-Use-task-checklists). No separate vote was taken.

## Decision
An item can have up to five levels of indented descendants beneath it. The top-level item is unindented.

## Consequences
The Nested Subtasks setting does not change checklist depth.

## Acceptance criteria
- **Given** two top-level items, **When** you indent the second under the first, **Then** it becomes a child item.
- **Given** four indented levels, **When** you add a fifth level, **Then** the fifth level is accepted.
- **Given** five indented levels, **When** you attempt a sixth, **Then** the checklist remains within five levels.
