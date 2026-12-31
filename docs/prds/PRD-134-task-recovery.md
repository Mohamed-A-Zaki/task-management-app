# PRD-134: Deleted tasks remain recoverable for 30 days

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-026](../features/FEAT-026-global-search.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-102](PRD-102-move-status-mapping.md)

## Context
A mistaken removal can hide a whole branch. Archiving serves a different purpose.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-026-global-search.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6533695640343-What-is-the-AI-Command-Bar) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Deletion sends a task and its subtasks to Trash for 30 days. Restore returns them to their original location during retention. Authorized users can undo deletion or movement. Archiving hides work from ordinary views while retaining search visibility.

## Consequences
Undo remains subject to access and current location rules.

## Acceptance criteria
- **Given** a deleted branch, **When** an authorized user restores it during retention, **Then** the branch returns to its original location.
- **Given** a moved task, **When** the editor undoes the move, **Then** the prior location is restored.
- **Given** the 30-day retention has expired, **When** restore is requested, **Then** the expired task cannot be restored.
