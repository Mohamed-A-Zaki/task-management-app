# PRD-336: Reopening preserves completed intervals

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-013](../features/FEAT-013-status-workflows.md)
- **Related:** [PRD-098](PRD-098-status-groups.md), [PRD-099](PRD-099-closed-status.md), [PRD-319](PRD-319-r1-completion-effects.md), [PRD-101](PRD-101-status-transitions.md), [PRD-102](PRD-102-move-status-mapping.md), [PRD-103](PRD-103-status-removal.md), supersedes [PRD-225](PRD-225-state-reopening.md) for R1

## Context
An editor may reopen completed work. Past completion intervals must remain intact.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Editors may return Done or Closed work to an available unfinished state. End the completed interval, clear the current completion timestamp, recalculate overdue state and retain history. Restoring inheritance requires a complete valid remap of all in-use states.

## Consequences
Historical completion survives another period of work.

## Acceptance criteria
- **Given** a task completes again, **When** a report is requested, **Then** both completion intervals remain distinct.
- **Given** an inherited set lacks an in-use state, **When** mapping is cancelled, **Then** the existing workflow remains.
- **Given** a past-due Closed task, **When** it reopens into Active, **Then** the overdue flag returns.
