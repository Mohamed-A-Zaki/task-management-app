# PRD-381: Reopening does not rewrite closed Sprint records

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-045](../features/FEAT-045-sprints.md)
- **Related:** [PRD-336](PRD-336-r1-state-reopening.md), [PRD-269](PRD-269-sprint-snapshot.md), supersedes [PRD-225](PRD-225-state-reopening.md) for R3

## Context
Completed work may need another pass. A blocker can return after downstream work starts.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Preserve the recorded completion intervals and frozen Sprint results when a task is reopened or completed again.

## Consequences
Reopening current work cannot change a prior commitment.

## Acceptance criteria
- **Given** work reopens after Sprint close, **When** historical velocity loads, **Then** the recorded result remains.
- **Given** the task completes again, **When** its history opens, **Then** both intervals are visible.
- **Given** a later points change occurs, **When** the closed Sprint refreshes, **Then** no new points replace the snapshot.
