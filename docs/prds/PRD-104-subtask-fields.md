# PRD-104: Subtasks track work independently within the List workflow

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-091](PRD-091-assignee-count.md), [PRD-093](PRD-093-task-dates.md), [PRD-095](PRD-095-priority-levels.md), [PRD-101](PRD-101-status-transitions.md)

## Context
A parent task can span several owners. Each step can progress separately.

## Options offered and your choice
Approved under the user's standing instruction to follow [ClickUp Intro to subtasks](https://help.clickup.com/hc/en-us/articles/6309825777943-Intro-to-subtasks) and [ClickUp Statuses FAQ](https://help.clickup.com/hc/en-us/articles/6309465975063-Statuses-FAQ). No separate vote was taken.

## Decision
A subtask has its own assignees, dates, priority and current status. Available statuses come from its List, including for nested subtasks.

## Consequences
Parent and child may occupy different stages.

## Acceptance criteria
- **Given** a task with a subtask, **When** you change the child's priority and due date, **Then** the parent's values remain unchanged.
- **Given** a nested subtask, **When** you select another available List status, **Then** only that subtask changes status.
- **Given** a status outside the List workflow, **When** you try to apply it to the subtask, **Then** the existing status remains.
