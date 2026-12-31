# PRD-115: Assigned comments have a separate resolution state

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-016](../features/FEAT-016-task-discussions.md)
- **Related:** [PRD-051](PRD-051-team-assignments.md), [PRD-110](PRD-110-incomplete-warning.md)

## Context
A question may need an owner. It can be answered before the task is finished.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-016-task-discussions.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6311126397591-Assign-comments) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
An eligible person or Team can receive a comment as an unresolved action. Resolving it clears that action while preserving the thread and parent task status.

## Consequences
Only unresolved assignments contribute to the assigned-comment closure warning.

## Acceptance criteria
- **Given** a new assignment, **When** the recipient opens assigned comments, **Then** the action is outstanding.
- **Given** one outstanding comment, **When** it is resolved, **Then** the discussion remains with no outstanding action.
- **Given** a private task, **When** an unauthorized teammate follows the assignment, **Then** no discussion is disclosed.
