# PRD-217: Task recovery restores only the deleted branch

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-078](PRD-078-location-trash.md), [PRD-314](PRD-314-r1-trash-restoration-rights.md), [PRD-315](PRD-315-r1-restoration-destination.md), [PRD-316](PRD-316-r1-quick-undo.md), [PRD-102](PRD-102-move-status-mapping.md), [PRD-134](PRD-134-task-recovery.md)

## Context
A deleted parent may contain independently deleted children. Undo must not resurrect unrelated work.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6311742742423-Restore-items-from-the-Trash). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Task deletion requires full access. The deleting user with current full rights or an Owner or Admin with current full rights may restore during task retention. Restore the original parent first, then only descendants deleted in the same operation. Apply the location undo window and latest-action rule to task moves and deletions, checking current access and valid mappings. Expiry permanently removes recoverability.

## Consequences
Undo cannot bypass Trash authority.

## Acceptance criteria
- **Given** a parent and child deleted together, **When** the original List is restored first, **Then** branch recovery returns both.
- **Given** a child was deleted earlier, **When** the parent returns, **Then** the child stays in Trash.
- **Given** the undo window has elapsed or rights disappeared, **When** undo is attempted, **Then** the operation is refused.
