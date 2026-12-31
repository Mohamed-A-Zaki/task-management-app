# PRD-348: Repeat copies use the configured local calendar

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-034](../features/FEAT-034-recurrence.md)
- **Related:** [PRD-026](PRD-026-personal-timezone.md), [PRD-093](PRD-093-task-dates.md), [PRD-151](PRD-151-repeat-trigger.md), [PRD-152](PRD-152-repeat-content.md), [PRD-153](PRD-153-secondary-lists.md), [PRD-333](PRD-333-r1-creation-validation.md), supersedes [PRD-257](PRD-257-repeat-calendar.md) for R2

## Context
A repeat can fall on a missing date or collide with a schedule edit. Reusing an old task would violate local history.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Keep new-copy mode only. Use the creator's zone at configuration. Clamp missing days to month end without changing the anchor. Advance skipped times to the next valid instant and choose the first repeated instant. Edits or stopping cancel unstarted occurrences. Revalidate the current home List and required values. Copy no comments, direct grants or secondary placements. Failed validation remains retryable for that occurrence.

## Consequences
Reprocessing a scheduled instant cannot duplicate its successor.

## Acceptance criteria
- **Given** a monthly January 31 schedule, **When** February and March run, **Then** February uses its last day and March uses 31.
- **Given** the local hour repeats, **When** both instants pass, **Then** one successor exists.
- **Given** the schedule stops before dispatch, **When** the old occurrence is retried, **Then** no copy is made.
