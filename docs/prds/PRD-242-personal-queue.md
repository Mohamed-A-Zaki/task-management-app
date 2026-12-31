# PRD-242: Personal work separates unscheduled items from dated commitments

- **Status:** Superseded by [PRD-341](PRD-341-r1-personal-queue.md)
- **Release successors:** R1 [PRD-341](PRD-341-r1-personal-queue.md), R2 [PRD-353](PRD-353-r2-secondary-placements-never-expand-the-home-audience.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-025](../features/FEAT-025-my-work.md)
- **Related:** [PRD-094](PRD-094-overdue-cutoff.md), [PRD-115](PRD-115-assigned-comments.md), [PRD-131](PRD-131-my-work.md), [PRD-132](PRD-132-personal-tools.md)

## Context
An undated assignment still needs an owner. Personal work should not leak across memberships.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/18377842006167-Use-Personal-List). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Display open undated assignments in Unscheduled, keep Completed separate and remove departed assignments. Provide a private Personal List per participating user scoped to their Workspace with its own status set and ordinary task validation. Additional placements never grant access. Reminder recipients may complete or dismiss their own reminder. Departure cancels pending reminders to them without notifying a replacement.

## Consequences
Personal work cannot be discovered by another member through search.

## Acceptance criteria
- **Given** an undated assignment arrives, **When** Home opens, **Then** it appears once in Unscheduled.
- **Given** the recipient dismisses a reminder, **When** its due time returns, **Then** no repeat is delivered.
- **Given** a departing recipient, **When** their reminder becomes due, **Then** no content is sent.
