# PRD-229: A confirmed merge retains the chosen surviving task

- **Status:** Superseded by [PRD-339](PRD-339-r1-merge-work.md)
- **Release successors:** R1 [PRD-339](PRD-339-r1-merge-work.md), R2 [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md), R3 [PRD-380](PRD-380-r3-task-duplication-never-copies-logged-effort.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-015](../features/FEAT-015-bulk-operations.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md), [PRD-106](PRD-106-subtask-count.md), [PRD-134](PRD-134-task-recovery.md)

## Context
Duplicate reports split discussion. Combining audiences risks disclosing private information.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309881445399-Merge-tasks). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Allow full editors to select at least two independent roots in the same List with identical audiences and one survivor. Preview conflicts and require confirmation. Keep survivor fields, append source descriptions with attribution and transfer comments, attachments, checklists and subtasks once. Preserve work history and source IDs as restricted references. Retire duplicate records from active views. Reject incompatible types, invalid links, quota overruns or running timers atomically.

## Consequences
A retry cannot duplicate transferred content.

## Acceptance criteria
- **Given** two eligible reports, **When** a survivor is confirmed, **Then** one active task contains both histories.
- **Given** one target only, **When** merge is requested, **Then** no change occurs.
- **Given** different audiences or an invalid branch, **When** confirmation is attempted, **Then** all originals remain intact.
