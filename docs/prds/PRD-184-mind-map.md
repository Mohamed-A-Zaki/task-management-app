# PRD-184: Mind Maps distinguish freeform ideas from task structure

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-053](../features/FEAT-053-mind-maps-and-maps.md)
- **Related:** [PRD-104](PRD-104-subtask-fields.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Planning can start before tasks exist. A task diagram must represent actual work.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-053-mind-maps-and-maps.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6310295262231-Create-and-share-a-Mind-Map) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Offer freeform nodes and branches or a task-based map of visible tasks and subtasks. Freeform editing alone creates no task. Task hierarchy edits follow task permissions and nesting limits.

## Consequences
Changing the representation cannot reveal hidden branches.

## Acceptance criteria
- **Given** a freeform map, **When** a branch is added, **Then** no task is created.
- **Given** a visible parent and child, **When** the task map opens, **Then** their hierarchy is shown.
- **Given** a hidden child, **When** an unauthorized viewer opens the map, **Then** its label is absent.
