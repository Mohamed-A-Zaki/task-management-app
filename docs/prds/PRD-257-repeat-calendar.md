# PRD-257: Recurrence creates one new home-List task per eligible local occurrence

- **Status:** Superseded by [PRD-348](PRD-348-r2-repeat-calendar.md)
- **Release successors:** R2 [PRD-348](PRD-348-r2-repeat-calendar.md), R3 [PRD-380](PRD-380-r3-task-duplication-never-copies-logged-effort.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-034](../features/FEAT-034-recurrence.md)
- **Related:** [PRD-026](PRD-026-personal-timezone.md), [PRD-093](PRD-093-task-dates.md), [PRD-151](PRD-151-repeat-trigger.md), [PRD-152](PRD-152-repeat-content.md), [PRD-153](PRD-153-secondary-lists.md), [PRD-219](PRD-219-creation-validation.md)

## Context
A repeat can fall on a missing date or collide with a schedule edit. Reusing an old task would violate local history.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309885016471-Use-recurring-tasks). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Keep new-copy mode only. Use the schedule creator's saved zone at configuration, clamp missing month days to the last day without shifting the original anchor, advance skipped times to the next valid instant and choose the first repeated instant. Changes or stopping cancel unstarted occurrences. Revalidate the current home List and required values. Copy no tracked time, comments, direct grants or secondary placements. Failed validation remains retryable for that occurrence.

## Consequences
A retry or clock repetition cannot create another successor.

## Acceptance criteria
- **Given** a monthly January 31 schedule, **When** February and March run, **Then** February uses its last day and March uses 31.
- **Given** the local hour repeats, **When** both instants pass, **Then** one successor exists.
- **Given** the schedule stops before dispatch, **When** the old occurrence is retried, **Then** no copy is made.
