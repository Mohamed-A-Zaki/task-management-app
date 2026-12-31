# PRD-105: Nested subtasks use a configurable depth limit

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-104](PRD-104-subtask-fields.md)

## Context
Teams need different levels of detail. The [project brief](../../ref/BUSINESS.md) sets a seven-level ceiling.

## Options offered and your choice
Approved under the user's standing instruction to follow [ClickUp Create nested subtasks](https://help.clickup.com/hc/en-us/articles/6304431740055-Create-nested-subtasks). No separate vote was taken.

## Decision
Direct subtasks are available without nesting. Enabling Nested Subtasks allows a configurable depth with a default of three levels and a maximum of seven, counting direct subtasks as level one. Reducing the limit preserves existing descendants but prevents new additions beyond it.

## Consequences
A deeper existing branch can remain visible after a limit change.

## Acceptance criteria
- **Given** nesting disabled, **When** you try to create a child of a direct subtask, **Then** no nested item is created.
- **Given** the default enabled setting, **When** you create a third level and attempt a fourth, **Then** only the third level is accepted.
- **Given** a seven-level branch, **When** you lower the limit to three and try adding another level, **Then** the branch remains intact and the addition fails.
