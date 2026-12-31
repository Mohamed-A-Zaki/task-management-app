# PRD-166: Each person can run only one timer

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-043](../features/FEAT-043-time-tracking.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md)

## Context
People switch tasks during the day. Simultaneous timers would double-count live work.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-043-time-tracking.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6304106812823-Track-time-on-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Allow timed and manual entries with a billable flag, tags and notes. A user can have only one running timer at a time across tasks.

## Consequences
Manual logging does not start another timer.

## Acceptance criteria
- **Given** a stopped timer, **When** the user logs 30 minutes manually, **Then** the entry records 30 minutes.
- **Given** a running timer, **When** the user stops it, **Then** elapsed work becomes a time entry.
- **Given** one active timer, **When** another start is requested, **Then** at most one timer remains active.
