# PRD-110: Selected Spaces warn before closing unfinished work

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-317](PRD-317-r1-space-tools.md), [PRD-319](PRD-319-r1-completion-effects.md), [PRD-101](PRD-101-status-transitions.md), [PRD-109](PRD-109-checklist-progress.md)

## Context
Closing a task can hide unfinished steps. Teams may want warnings for only some categories.

## Options offered and your choice
Approved under the user's standing instruction to follow [ClickUp Incomplete Warning](https://help.clickup.com/hc/en-us/articles/6304420229527-Incomplete-Warning). No separate vote was taken.

## Decision
Incomplete Warning applies one shared selection of checks to enabled Spaces. The selectable triggers are subtasks outside Closed, unchecked checklist items and unresolved assigned comments. Anyone attempting to close a task with a selected trigger sees a warning before closure.

## Consequences
A Done subtask still counts as open for this warning. The warning itself does not resolve outstanding work.

## Acceptance criteria
- **Given** checklist warnings enabled in a Space, **When** you attempt to close a task with one unchecked item, **Then** a warning appears before closure.
- **Given** subtask warnings enabled, **When** you attempt to close a parent with a Done subtask, **Then** a warning appears because the child is still open.
- **Given** only assigned comment warnings enabled, **When** you close a task with unchecked items but no unresolved assigned comments, **Then** no incomplete warning appears.
- **Given** a Space outside the enabled set, **When** you close a task with unfinished steps, **Then** this setting produces no warning.
