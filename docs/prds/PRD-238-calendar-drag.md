# PRD-238: Scheduling preserves calendar intent across timezones

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-021](../features/FEAT-021-calendar.md)
- **Related:** [PRD-026](PRD-026-personal-timezone.md), [PRD-093](PRD-093-task-dates.md), [PRD-094](PRD-094-overdue-cutoff.md), [PRD-124](PRD-124-calendar-scheduling.md)

## Context
Timed and date-only tasks behave differently. A period can cross a clock change.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310085740183-Intro-to-Calendar-view). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Keep undated work in an unscheduled tray. A day drop sets a date-only due date and an explicit slot sets a timed one. Shift both ends of an existing span by the same local calendar displacement. Preserve wall time in the chosen scheduling zone. Require an explicit valid replacement for nonexistent or ambiguous times. Store timed intent as an instant and retain date-only days across zones.

## Consequences
Date-only overdue evaluation still follows the viewer's local day.

## Acceptance criteria
- **Given** a three-day span, **When** it moves by two local days, **Then** its calendar length stays three days.
- **Given** two users in different zones, **When** they view the same date-only due day, **Then** each sees it end at their own midnight.
- **Given** a slot is skipped or repeated during a clock change, **When** the move is attempted, **Then** nothing changes until a valid instant is chosen.
