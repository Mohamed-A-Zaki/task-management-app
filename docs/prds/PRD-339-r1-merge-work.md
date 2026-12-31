# PRD-339: Merged roots retain one survivor and their private history

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-015](../features/FEAT-015-bulk-operations.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md), [PRD-106](PRD-106-subtask-count.md), [PRD-134](PRD-134-task-recovery.md), [PRD-111](PRD-111-bulk-selection.md), supersedes [PRD-229](PRD-229-merge-work.md) for R1

## Context
Duplicate reports split discussion. Combining audiences risks disclosing private information.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Full editors select at least two independent roots in the same List with identical audiences and one survivor. Preview conflicts and confirm. Keep survivor fields, append source descriptions with attribution and transfer comments, attachments, checklists and subtasks once. Preserve history and IDs as restricted references. Retire duplicates from active views. Reject invalid links or quota overruns atomically.

## Consequences
A consolidated task retains a trace of its retired sources.

## Acceptance criteria
- **Given** two eligible reports, **When** a survivor is confirmed, **Then** one active task contains both histories.
- **Given** one target only, **When** merge is requested, **Then** no change occurs.
- **Given** different audiences or an invalid branch, **When** confirmation is attempted, **Then** all originals remain intact.
