# PRD-227: Task conversion preserves identity and valid descendants

- **Status:** Superseded by [PRD-338](PRD-338-r1-task-conversion.md)
- **Release successors:** R1 [PRD-338](PRD-338-r1-task-conversion.md), R2 [PRD-353](PRD-353-r2-secondary-placements-never-expand-the-home-audience.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-102](PRD-102-move-status-mapping.md), [PRD-104](PRD-104-subtask-fields.md), [PRD-105](PRD-105-subtask-depth.md), [PRD-106](PRD-106-subtask-count.md), [PRD-153](PRD-153-secondary-lists.md)

## Context
A small step can grow into independent work. Conversion changes the parent relationship.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309958824727-Tasks-in-Multiple-Lists). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Editors with move rights may demote a task under an accessible parent or promote a subtask to an independent task in its home List. Apply all subtree move checks. Keep IDs, history and valid secondary placements. An editor can convert an unchecked checklist step into a new valid task or subtask, replacing the step with a link only after success.

## Consequences
Conversion cannot bypass task creation or tree limits.

## Acceptance criteria
- **Given** a subtask with history, **When** it is promoted, **Then** its ID and history remain.
- **Given** a valid open checklist step, **When** conversion succeeds, **Then** one linked task exists.
- **Given** a full destination tree, **When** conversion is requested, **Then** the original step or task is unchanged.
