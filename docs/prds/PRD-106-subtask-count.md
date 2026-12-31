# PRD-106: A root task supports up to 1,000 descendants

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-104](PRD-104-subtask-fields.md), [PRD-105](PRD-105-subtask-depth.md)

## Context
Counting only direct children would overlook nested work. The [project brief](../../ref/BUSINESS.md) sets one limit per root task.

## Options offered and your choice
Approved under the user's standing instruction to follow [ClickUp Intro to subtasks](https://help.clickup.com/hc/en-us/articles/6309825777943-Intro-to-subtasks). No separate vote was taken.

## Decision
A root task can have at most 1,000 subtasks across all levels combined. The root itself is excluded.

## Consequences
Moving down a level does not provide a fresh quota.

## Acceptance criteria
- **Given** a root with 998 descendants, **When** you add a direct subtask, **Then** the total becomes 999.
- **Given** 999 descendants and sufficient depth, **When** you add a nested subtask, **Then** the total reaches 1,000.
- **Given** 1,000 descendants, **When** you try to add another child anywhere in the tree, **Then** the total remains 1,000.
