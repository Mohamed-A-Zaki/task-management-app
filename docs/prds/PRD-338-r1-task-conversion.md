# PRD-338: Task conversions retain identity and hierarchy integrity

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-102](PRD-102-move-status-mapping.md), [PRD-104](PRD-104-subtask-fields.md), [PRD-105](PRD-105-subtask-depth.md), [PRD-106](PRD-106-subtask-count.md), [PRD-337](PRD-337-r1-subtree-move.md), supersedes [PRD-227](PRD-227-task-conversion.md) for R1

## Context
A small step can grow into independent work. Conversion changes the parent relationship.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Editors with move rights may demote a task under a readable parent or promote a subtask in its home List. Apply branch move checks and keep IDs and history. An editor can convert an unchecked step to a task or subtask, replacing it with a link only after successful creation.

## Consequences
An unsuccessful conversion leaves its source intact.

## Acceptance criteria
- **Given** a subtask with history, **When** it is promoted, **Then** its ID and history remain.
- **Given** a valid open checklist step, **When** conversion succeeds, **Then** one linked task exists.
- **Given** a full destination tree, **When** conversion is requested, **Then** the original step or task is unchanged.
