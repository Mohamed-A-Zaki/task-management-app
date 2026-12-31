# PRD-380: Task duplication never copies logged effort

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R3
- **Feature:** [FEAT-043](../features/FEAT-043-time-tracking.md)
- **Related:** [PRD-335](PRD-335-r1-task-copy.md), [PRD-339](PRD-339-r1-merge-work.md), [PRD-348](PRD-348-r2-repeat-calendar.md), [PRD-166](PRD-166-time-entry.md), supersedes [PRD-224](PRD-224-task-copy.md), [PRD-229](PRD-229-merge-work.md), [PRD-257](PRD-257-repeat-calendar.md) for R3

## Context
Copying saves effort. A destination may expose work to new readers.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Exclude tracked time from independent and recurring copies. Reject a merge atomically while a participating task has a running timer.

## Consequences
Copied work starts without historic billable effort.

## Acceptance criteria
- **Given** a tracked task repeats, **When** its successor opens, **Then** no tracked time carries over.
- **Given** a timed task is copied, **When** the source is inspected, **Then** original time remains.
- **Given** one merge participant has a live timer, **When** merge is requested, **Then** no source changes.
