# PRD-228: Bulk changes use one outcome per selected target

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-015](../features/FEAT-015-bulk-operations.md)
- **Related:** [PRD-102](PRD-102-move-status-mapping.md), [PRD-111](PRD-111-bulk-selection.md), [PRD-112](PRD-112-bulk-updates.md), [PRD-113](PRD-113-bulk-results.md), [PRD-134](PRD-134-task-recovery.md)

## Context
Parent selection can overlap a child. Destructive changes need a clear scope.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309768265495-Manage-tasks-with-the-Bulk-Action-Toolbar). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Allow mixed task and subtask edits to supported common fields. Require independent root tasks for bulk move, archive, deletion and merge. Preview affected descendants and require confirmation for these actions. Validate each root with its whole branch separately. Identify failed roots and reasons without leaking hidden children. A retry includes failed roots only.

## Consequences
One invalid branch cannot corrupt a successful one.

## Acceptance criteria
- **Given** two selected roots, **When** one lacks a status mapping, **Then** only the valid branch moves and counts are one success and one failure.
- **Given** a parent and child are selected, **When** a bulk delete is requested, **Then** the mixed action is unavailable.
- **Given** a confirmed archive loses full rights, **When** execution starts, **Then** the affected branch is skipped and reported.
