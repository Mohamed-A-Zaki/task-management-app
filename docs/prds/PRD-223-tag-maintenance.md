# PRD-223: Tag changes propagate within the owning Space

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-096](PRD-096-tag-scope.md)

## Context
A shared label can appear on many tasks. Renaming must not create duplicates.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6304382595991-Create-and-edit-tags). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Editors may apply existing tags. Full Space rights permit creating, renaming and confirmed removal. Require a nonblank name unique ignoring case and surrounding spaces within the Space. Removal detaches the tag without removing work.

## Consequences
Identical names in separate Spaces remain independent.

## Acceptance criteria
- **Given** a shared label, **When** a manager renames it, **Then** all its uses reflect the new name.
- **Given** deletion is confirmed, **When** tasks are reopened, **Then** only the label is gone.
- **Given** a case-only collision with another tag, **When** rename is attempted, **Then** the existing tags remain.
