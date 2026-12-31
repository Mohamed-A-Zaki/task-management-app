# PRD-107: Each task supports up to 250 checklists of 500 items each

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-104](PRD-104-subtask-fields.md)

## Context
Some work needs only a set of small steps. Limits apply separately to the task, each checklist and each item description.

## Options offered and your choice
Approved under the user's standing instruction to follow [ClickUp Use task checklists](https://help.clickup.com/hc/en-us/articles/6309942197783-Use-task-checklists). No separate vote was taken.

## Decision
A task can hold up to 250 checklists. Each checklist can hold up to 500 items including indented items. Each item description can contain up to 500 characters.

## Consequences
A full checklist does not consume another checklist's item allowance.

## Acceptance criteria
- **Given** 249 checklists, **When** you add one more and attempt another, **Then** the task retains 250 checklists.
- **Given** 499 items in a checklist, **When** you add one item and attempt another, **Then** the checklist retains 500 items.
- **Given** a 500-character item description, **When** you save it and then try extending it to 501 characters, **Then** the first version is accepted and the longer version is rejected.
