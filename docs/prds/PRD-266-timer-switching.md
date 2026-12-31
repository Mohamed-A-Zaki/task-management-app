# PRD-266: Switching timers preserves nonoverlapping approved time

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-043](../features/FEAT-043-time-tracking.md)
- **Related:** [PRD-026](PRD-026-personal-timezone.md), [PRD-166](PRD-166-time-entry.md), [PRD-167](PRD-167-time-corrections.md), [PRD-168](PRD-168-weekly-approval.md)

## Context
Timers can span midnight or a weekly boundary. Historic hours must not change after approval.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6304106812823-Track-time-on-tasks). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Starting a second timer requires explicit switch confirmation. Stop the first and start the second at the same instant. Split elapsed time at local midnight using the entry's original zone. Reject overlapping manual intervals and negative durations. Apply correction rights to deletion. Require running timers to stop before submitting an affected week and reject edits or new entries inside locked weeks.

## Consequences
Changing profile timezone does not move accepted hours between weeks.

## Acceptance criteria
- **Given** a timer runs from 23:45 to 00:15 on an ordinary night, **When** it stops, **Then** each date gets 15 minutes.
- **Given** the user cancels a switch, **When** timers refresh, **Then** only the original continues.
- **Given** a proposed interval overlaps a locked week, **When** an Admin submits it, **Then** no portion is posted.
