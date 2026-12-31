# PRD-224: Copies start with independent task identities

- **Status:** Superseded by [PRD-335](PRD-335-r1-task-copy.md)
- **Release successors:** R1 [PRD-335](PRD-335-r1-task-copy.md), R2 [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md), R3 [PRD-380](PRD-380-r3-task-duplication-never-copies-logged-effort.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-076](PRD-076-location-copies.md), [PRD-104](PRD-104-subtask-fields.md), [PRD-117](PRD-117-attachment-scan.md)

## Context
Copying saves effort. A destination may expose work to new readers.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309819303703-Duplicate-a-task). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Require source read and target creation rights. Preview the new audience and require confirmation of any expansion. Copy selected readable description, field values, cleared checklist items and optional readable descendants with new identities. Revalidate target requirements, statuses and assignees. Exclude history, followers, direct grants, private references and tracked time.

## Consequences
A rejected branch copy cannot leave a partial tree.

## Acceptance criteria
- **Given** a valid source, **When** a copy is edited, **Then** the original is unchanged.
- **Given** a destination has broader visibility, **When** the editor cancels, **Then** nothing is created.
- **Given** a mandatory target value is missing, **When** copy runs, **Then** the copy awaits correction without creating tasks.
