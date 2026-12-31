# PRD-109: Checklist items track responsibility and completion individually

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-051](PRD-051-team-assignments.md), [PRD-107](PRD-107-checklist-limits.md)

## Context
A small step may belong to someone other than the task owner. Progress should be visible without opening every task.

## Options offered and your choice
Approved under the user's standing instruction to follow [ClickUp Use task checklists](https://help.clickup.com/hc/en-us/articles/6309942197783-Use-task-checklists). No separate vote was taken.

## Decision
A checklist item can be unassigned or assigned to a person or a Team under [PRD-051](PRD-051-team-assignments.md). Users can assign all items in a checklist to one Workspace member. Each item can be checked or unchecked independently. List view shows completed item counts.

## Consequences
Assigning a step leaves the task's own assignees unchanged.

## Acceptance criteria
- **Given** two unchecked items assigned to different people, **When** you check one item, **Then** the completed count is one.
- **Given** a checklist with different owners, **When** you assign all items to one member, **Then** every item in that checklist has that owner.
- **Given** one completed item, **When** you uncheck it, **Then** the completed count returns to zero.
