# PRD-225: Reopening restores unfinished dependencies without rewriting history

- **Status:** Superseded by [PRD-336](PRD-336-r1-state-reopening.md)
- **Release successors:** R1 [PRD-336](PRD-336-r1-state-reopening.md), R2 [PRD-360](PRD-360-r2-blockers-follow-completion-and-reopening.md), R3 [PRD-381](PRD-381-r3-reopening-does-not-rewrite-closed-sprint-records.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-013](../features/FEAT-013-status-workflows.md)
- **Related:** [PRD-098](PRD-098-status-groups.md), [PRD-099](PRD-099-closed-status.md), [PRD-100](PRD-100-completion-effects.md), [PRD-101](PRD-101-status-transitions.md), [PRD-102](PRD-102-move-status-mapping.md), [PRD-103](PRD-103-status-removal.md), [PRD-149](PRD-149-dependency-cycle.md)

## Context
Completed work may need another pass. A blocker can return after downstream work starts.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309452618647-Manage-task-statuses). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
An editor can return Done or Closed work to an available unfinished state. End the completed interval, clear the current completion timestamp and recalculate deadlines and open blocking links. Keep historical intervals and closed Sprint snapshots. Never roll back downstream status automatically. Restoring inheritance requires a complete valid remap for every in-use state before the change.

## Consequences
Work can resume without silently reopening other completed tasks.

## Acceptance criteria
- **Given** a closed blocker and active dependent, **When** the blocker returns to Active, **Then** blocking resumes and the dependent remains Active.
- **Given** a task completes again, **When** a report is requested, **Then** both completion intervals remain distinct.
- **Given** an inherited set lacks an in-use state, **When** mapping is cancelled, **Then** the existing workflow remains.
